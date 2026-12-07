import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export interface RsvpSubmissionInput {
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  attendingEvents: string[];
  message: string;
}

function createRsvpDocumentId(): string {
  const timestamp = Date.now().toString(36);
  const randomBytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randomBytes);
  } else {
    for (let i = 0; i < randomBytes.length; i += 1) {
      randomBytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const suffix = Array.from(randomBytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `rsvp_${timestamp}_${suffix}`;
}

export async function submitGuestRsvp(input: RsvpSubmissionInput): Promise<string> {
  const sanitizedName = input.guestName.trim().slice(0, 120);
  if (!sanitizedName) {
    throw new Error('Please enter your name before submitting.');
  }

  const attending = input.attending === 'no' ? 'no' : 'yes';
  const normalizedCount =
    attending === 'no'
      ? 0
      : Math.min(10, Math.max(1, Math.round(Number(input.guestCount) || 1)));

  const sanitizedEvents =
    attending === 'no'
      ? []
      : input.attendingEvents
          .map((item) => item.trim().slice(0, 60))
          .filter((item) => item.length > 0)
          .slice(0, 5);

  const sanitizedMessage = input.message.trim().slice(0, 500);
  const rsvpId = createRsvpDocumentId();
  const collectionPath = 'rsvps';

  try {
    await setDoc(doc(db, collectionPath, rsvpId), {
      guestName: sanitizedName,
      attending,
      guestCount: normalizedCount,
      attendingEvents: sanitizedEvents,
      message: sanitizedMessage,
      createdAt: serverTimestamp(),
    });
    return rsvpId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${collectionPath}/${rsvpId}`);
  }
}
