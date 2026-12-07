import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { FirebaseService } from './core/firebase.service';
import { User } from 'firebase/auth';

type Section='overview'|'inbox'|'content'|'studio'|'weekly'|'calendar'|'sources'|'channels'|'users'|'settings';
type CalendarEntry={id:number;title:string;date:string;type:string;responsible:string};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule,IonicModule],templateUrl:'./app.component.html',styleUrl:'./app.component.scss'})
export class AppComponent {
  currentUser: User | null = null;

  constructor(private readonly firebase: FirebaseService) {
    this.firebase.user$.subscribe(user => {
      this.currentUser = user;
      this.loggedIn = !!user;
    });
  }

  get firebaseEnabled(): boolean { return this.firebase.enabled; }

  async loginWithFirebase() {
    if (!this.email.trim() || !this.password) {
      this.loginError = 'Ingresa tu correo y contraseña.';
      return;
    }
    if (!this.firebase.enabled) {
      this.loginError = 'La conexión con Firebase no está disponible. Recarga la aplicación e inténtalo nuevamente.';
      return;
    }

    this.loginLoading = true;
    this.loginError = '';
    try {
      await this.firebase.signIn(this.email.trim(), this.password);
      this.password = '';
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code;
      const messages: Record<string, string> = {
        'auth/invalid-email': 'El formato del correo electrónico no es válido.',
        'auth/invalid-credential': 'El correo o la contraseña son incorrectos.',
        'auth/user-not-found': 'No existe una cuenta asociada a ese correo.',
        'auth/wrong-password': 'La contraseña ingresada es incorrecta.',
        'auth/user-disabled': 'Esta cuenta está deshabilitada. Contacta al administrador.',
        'auth/too-many-requests': 'Se realizaron demasiados intentos. Espera unos minutos e inténtalo nuevamente.',
        'auth/network-request-failed': 'No se pudo conectar con Firebase. Revisa tu conexión a Internet.',
        'auth/operation-not-allowed': 'El acceso por correo y contraseña no está habilitado en Firebase.',
        'auth/unauthorized-domain': 'Este dominio no está autorizado para utilizar Firebase Authentication.'
      };
      this.loginError = (code && messages[code]) || 'No fue posible iniciar sesión. Verifica tus datos e inténtalo nuevamente.';
    } finally {
      this.loginLoading = false;
    }
  }

  // En desarrollo, el sitio público se sirve en el puerto 5500; en producción vive en la raíz del dominio.
  readonly publicSiteUrl = window.location.port === '4200' ? 'http://localhost:5500/' : '/';
  loggedIn=false; loginError=''; loginLoading=false; email=''; password=''; active:Section='overview'; mobileMenu=false; showProfileMenu=false;
  sectionTitles:Record<Section,string>={overview:'Resumen general',inbox:'Recepción y análisis',content:'Publicaciones',studio:'Producción audiovisual',weekly:'Programa semanal',calendar:'Calendario editorial',sources:'Fuentes y newsletters',channels:'Canales conectados',users:'Usuarios y permisos',settings:'Configuración IA'};
  mails=[{sender:'Mike Holcomb · Guarding Gears',subject:'Hack or Bad Update? Down Is Still Down.',date:'Hoy · 09:42',category:'OT / ICS',status:'Nuevo',summary:'Boletín sobre interrupciones de servicios, incidentes OT/ICS, vulnerabilidades industriales y continuidad operacional.'},{sender:'SecurityWeek',subject:'Industrial cybersecurity weekly briefing',date:'Ayer · 16:20',category:'Ciberseguridad',status:'Analizado',summary:'Resumen de vulnerabilidades y alertas de seguridad relevantes para entornos industriales.'},{sender:'Industria Noticias',subject:'Automatización y energía: resumen semanal',date:'03 dic · 11:10',category:'Industria',status:'Nuevo',summary:'Noticias sobre minería, energía, automatización y tecnología aplicada.'}];
  selectedMail=0; posts=[{title:'La continuidad operacional también se juega en la ciberseguridad',channel:'LinkedIn',status:'En revisión',source:'Guarding Gears',text:'Una interrupción tecnológica puede afectar la operación industrial, independiente de su origen. ¿Está preparada tu organización para responder?'},{title:'¿Qué ocurre cuando un sistema crítico deja de funcionar?',channel:'LinkedIn',status:'Borrador',source:'Guarding Gears',text:'La planificación de continuidad debe considerar escenarios de indisponibilidad, responsables y procedimientos alternativos.'},{title:'Tecnología y seguridad en la industria conectada',channel:'Instagram',status:'Aprobado',source:'Edición editorial',text:'Automatización, conectividad y seguridad deben avanzar de manera coordinada.'}];
  selectedPost=0; showEditor=false; showCreateUser=false; draftTitle=''; draftText=''; newUserEmail=''; newUserRole='Editor'; toastMessage=''; selectedSource='Newsletter'; selectedFormat='Newsletter · 60 segundos';
  showCalendarForm=false; newCalendarTitle=''; newCalendarDate=new Date().toISOString().slice(0,10); newCalendarType='Tarea'; newCalendarResponsible='';
  calendarDate=new Date(2026,11,1); calendarWeekdays=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  calendarEvents:CalendarEntry[]=[
    {id:1,title:'LinkedIn · OT/ICS',date:'2026-12-08',type:'LinkedIn',responsible:'Editor'},
    {id:2,title:'Clip · Instagram',date:'2026-12-10',type:'Instagram',responsible:'Producción'},
    {id:3,title:'LinkedIn · Industria',date:'2026-12-14',type:'LinkedIn',responsible:'Editor'},
    {id:4,title:'Reel · Facebook',date:'2026-12-17',type:'Instagram',responsible:'Producción'},
    {id:5,title:'Resumen semanal',date:'2026-12-21',type:'YouTube',responsible:'Editor'},
    {id:6,title:'Revisión editorial',date:'2026-12-23',type:'Tarea',responsible:'Aprobador'},
    {id:7,title:'Preparar guion',date:'2026-12-28',type:'Producción',responsible:'Producción'}
  ];

  get calendarMonthLabel():string{return this.calendarDate.toLocaleDateString('es-CL',{month:'long',year:'numeric'}).replace(/^./,c=>c.toUpperCase());}
  get calendarCells(){const year=this.calendarDate.getFullYear(),month=this.calendarDate.getMonth();const first=new Date(year,month,1);const offset=(first.getDay()+6)%7;const start=new Date(year,month,1-offset);const today=new Date();return Array.from({length:42},(_,i)=>{const date=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);const key=this.calendarDateKey(date);return {date,inMonth:date.getMonth()===month,isToday:date.getFullYear()===today.getFullYear()&&date.getMonth()===today.getMonth()&&date.getDate()===today.getDate(),events:this.calendarEvents.filter(e=>e.date===key)};});}
  private calendarDateKey(date:Date):string{return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
  changeCalendarMonth(delta:number){this.calendarDate=new Date(this.calendarDate.getFullYear(),this.calendarDate.getMonth()+delta,1);}
  goToCurrentMonth(){const now=new Date();this.calendarDate=new Date(now.getFullYear(),now.getMonth(),1);}
  addCalendarEvent(){if(!this.newCalendarTitle.trim()||!this.newCalendarDate){this.notify('Ingresa un nombre y una fecha para la actividad.');return;}this.calendarEvents.push({id:Date.now(),title:this.newCalendarTitle.trim(),date:this.newCalendarDate,type:this.newCalendarType,responsible:this.newCalendarResponsible.trim()});this.newCalendarTitle='';this.newCalendarResponsible='';this.showCalendarForm=false;this.notify('Actividad añadida al calendario de demostración.');}
  enterDemo(){this.loggedIn=true;this.loginError='';this.active='overview';}
  async logout(){if(this.firebase.enabled){try{await this.firebase.signOut();}catch{this.notify('No fue posible cerrar la sesión.');return;}}this.loggedIn=false;this.currentUser=null;this.password='';this.active='overview';}
  navigate(s:Section){this.active=s;this.mobileMenu=false;}
  analyze(){this.mails[this.selectedMail].status='Analizado';this.toastMessage='Análisis de demostración completado. No se ejecutó un modelo externo.';}
  approve(post:any){post.status='Aprobado';this.toastMessage='Publicación aprobada en el prototipo.';}
  saveDraft(){if(this.draftTitle.trim()){this.posts.unshift({title:this.draftTitle,channel:'LinkedIn',status:'Borrador',source:'Creación manual',text:this.draftText});this.draftTitle='';this.draftText='';this.showEditor=false;this.toastMessage='Borrador guardado localmente en esta sesión.';}}
  createUser(){if(this.newUserEmail.includes('@')){this.toastMessage='Solicitud de alta simulada. En la versión Firebase solo un administrador podrá crear usuarios.';this.showCreateUser=false;this.newUserEmail='';}}
  notify(msg:string){this.toastMessage=msg;}
}
