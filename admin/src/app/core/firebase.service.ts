import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import {
  Auth,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  readonly enabled: boolean;
  readonly app: FirebaseApp | null;
  readonly auth: Auth | null;
  readonly db: Firestore | null;
  readonly user$: Observable<User | null>;

  constructor() {
    const config = environment.firebase;
    this.enabled = Object.values(config).every(value => typeof value === 'string' && value.trim().length > 0);

    if (this.enabled) {
      this.app = getApps().length ? getApp() : initializeApp(config);
      this.auth = getAuth(this.app);
      this.db = getFirestore(this.app);
      this.user$ = new Observable<User | null>(subscriber =>
        onAuthStateChanged(this.auth!, user => subscriber.next(user), error => subscriber.error(error))
      );
    } else {
      this.app = null;
      this.auth = null;
      this.db = null;
      this.user$ = of(null);
    }
  }

  async signIn(email: string, password: string): Promise<User> {
    if (!this.auth) {
      throw new Error('Firebase aún no está configurado. Puedes continuar en modo de maquetación.');
    }
    const credential = await signInWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  async signOut(): Promise<void> {
    if (this.auth) await signOut(this.auth);
  }
}
