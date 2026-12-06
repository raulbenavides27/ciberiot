import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

type Section='overview'|'inbox'|'content'|'studio'|'weekly'|'sources'|'channels'|'users'|'settings';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule,IonicModule],templateUrl:'./app.component.html',styleUrl:'./app.component.scss'})
export class AppComponent {\n  // En desarrollo, el sitio público se sirve en el puerto 5500; en producción vive en la raíz del dominio.\n  readonly publicSiteUrl = window.location.port === '4200' ? 'http://localhost:5500/' : '/';
  loggedIn=false; loginError=''; email='admin@ciberiot.com'; password=''; active:Section='overview'; mobileMenu=false;
  sectionTitles:Record<Section,string>={overview:'Resumen general',inbox:'Recepción y análisis',content:'Publicaciones',studio:'Producción audiovisual',weekly:'Programa semanal',sources:'Fuentes y newsletters',channels:'Canales conectados',users:'Usuarios y permisos',settings:'Configuración IA'};
  mails=[{sender:'Mike Holcomb · Guarding Gears',subject:'Hack or Bad Update? Down Is Still Down.',date:'Hoy · 09:42',category:'OT / ICS',status:'Nuevo',summary:'Boletín sobre interrupciones de servicios, incidentes OT/ICS, vulnerabilidades industriales y continuidad operacional.'},{sender:'SecurityWeek',subject:'Industrial cybersecurity weekly briefing',date:'Ayer · 16:20',category:'Ciberseguridad',status:'Analizado',summary:'Resumen de vulnerabilidades y alertas de seguridad relevantes para entornos industriales.'},{sender:'Industria Noticias',subject:'Automatización y energía: resumen semanal',date:'03 dic · 11:10',category:'Industria',status:'Nuevo',summary:'Noticias sobre minería, energía, automatización y tecnología aplicada.'}];
  selectedMail=0; posts=[{title:'La continuidad operacional también se juega en la ciberseguridad',channel:'LinkedIn',status:'En revisión',source:'Guarding Gears',text:'Una interrupción tecnológica puede afectar la operación industrial, independiente de su origen. ¿Está preparada tu organización para responder?'},{title:'¿Qué ocurre cuando un sistema crítico deja de funcionar?',channel:'LinkedIn',status:'Borrador',source:'Guarding Gears',text:'La planificación de continuidad debe considerar escenarios de indisponibilidad, responsables y procedimientos alternativos.'},{title:'Tecnología y seguridad en la industria conectada',channel:'Instagram',status:'Aprobado',source:'Edición editorial',text:'Automatización, conectividad y seguridad deben avanzar de manera coordinada.'}];
  selectedPost=0; showEditor=false; showCreateUser=false; draftTitle=''; draftText=''; newUserEmail=''; newUserRole='Editor'; toastMessage=''; selectedSource='Newsletter'; selectedFormat='Newsletter · 60 segundos';
  login(){if(this.email.trim()&&this.password.length>=4){this.loggedIn=true;this.loginError='';}else this.loginError='Ingresa el correo y una contraseña de al menos 4 caracteres. (Acceso de demostración)';}
  logout(){this.loggedIn=false;this.password='';this.active='overview';}
  navigate(s:Section){this.active=s;this.mobileMenu=false;}
  analyze(){this.mails[this.selectedMail].status='Analizado';this.toastMessage='Análisis de demostración completado. No se ejecutó un modelo externo.';}
  approve(post:any){post.status='Aprobado';this.toastMessage='Publicación aprobada en el prototipo.';}
  saveDraft(){if(this.draftTitle.trim()){this.posts.unshift({title:this.draftTitle,channel:'LinkedIn',status:'Borrador',source:'Creación manual',text:this.draftText});this.draftTitle='';this.draftText='';this.showEditor=false;this.toastMessage='Borrador guardado localmente en esta sesión.';}}
  createUser(){if(this.newUserEmail.includes('@')){this.toastMessage='Solicitud de alta simulada. En la versión Firebase solo un administrador podrá crear usuarios.';this.showCreateUser=false;this.newUserEmail='';}}
  notify(msg:string){this.toastMessage=msg;}
}