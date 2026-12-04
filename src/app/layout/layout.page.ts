import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonMenu, IonFab, IonFabButton, IonMenuButton, IonIcon, IonSelect, IonSelectOption} from '@ionic/angular/standalone';
import { Router, RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { home, person, people, chevronDown, chevronForward, options, filter, close, logOut, chevronUp, chevronBack } from 'ionicons/icons';
import { environment } from 'src/environments/environment';
import { PortalService } from 'src/services/portal.service';
import { ModuleService } from 'src/services/modulos/module.service';
import { PermisosService } from 'src/services/permisos.service';
import { UserInteractionService } from 'src/services/user-interaction-service.service';
import { ModalEditarFuncionarioPage } from '../models/modal-editar-funcionario/modal-editar-funcionario.page';
import { ModalController, AlertController } from '@ionic/angular';
import { MenuStateService } from 'src/services/menu-state.service';
import { SecureStorageService } from 'src/services/secure-storage.service';
import { FooterComponent } from '../components/footer/footer.component';

interface MenuItem {
  name: string
  href: string
  icon: string
  accion:string
  permisos:any
}

@Component({
  selector: 'app-layout',
  templateUrl: './layout.page.html',
  styleUrls: ['./layout.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonSelect, IonSelectOption, IonTitle, IonToolbar, CommonModule, FormsModule, IonMenu,IonMenuButton,RouterModule,IonIcon, ReactiveFormsModule, FooterComponent, IonFab, IonFabButton],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
  
})
export class LayoutPage implements OnInit {
  @ViewChild('content') content!: IonContent;
  @ViewChild('footer', { read: ElementRef }) footer!: ElementRef;
  
  menuItems: MenuItem[] = []
  funcionarios:number=0;
  param:any;
  filtros:any;
  filtroKeys:any;
  permisosFiltros:any
  rolesSelec:any;
  rolSeleccionado: number | null = null;
  version = environment.version;
  filtrosAbiertos = false;
  isHome = false;
  isPlanBeneficios = false;
  isMobile = false;
  mostrarMenu: boolean = false;
  fabBottom = 2;

  private footerObserver?: IntersectionObserver;

  constructor(private service:PortalService, 
    private alertController: AlertController,
    private moduleService:ModuleService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private permisosService:PermisosService,
    private UserInteractionService: UserInteractionService,
    private modalController: ModalController,
    private menuState: MenuStateService,
    private secureStorage: SecureStorageService
  ) {addIcons({ home, people, person, chevronDown, chevronUp, chevronBack, options, filter}); this.params()
    this.router.events.subscribe(() => {
        this.isHome = this.router.url === '/layout/home';
        this.isPlanBeneficios= this.router.url === '/layout/portal-beneficios';
      });}

      async ngAfterViewInit() {

    // Posición inicial
    this.actualizarPosicionFab();

    // Obtener el contenedor de scroll de Ionic
    const scrollElement = await this.content.getScrollElement();

    // Observar la visibilidad del footer
    this.footerObserver = new IntersectionObserver(
      (entries) => {

        const footerVisible = entries.some(
          entry => entry.isIntersecting
        );

        if (footerVisible) {

          // Cuando el footer aparece, colocar el FAB encima
          const footerHeight =
            this.footer.nativeElement.getBoundingClientRect().height;

          this.fabBottom = footerHeight + 16;

        } else {

          // Cuando desaparece, recuperar posición normal
          this.actualizarPosicionFab();

        }

      },
      {
        root: scrollElement,
        threshold: 0
      }
    );

    this.footerObserver.observe(this.footer.nativeElement);
  }

  actualizarPosicionFab() {
    this.fabBottom = this.isMobile ? 8 : 8;
  }

  ngOnDestroy() {
    this.footerObserver?.disconnect();
  }

  async ngOnInit() {
    await this.checkScreenSize();
    await this.roles()
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }

  // 🛠️ Método para verificar el tamaño de la pantalla
  private checkScreenSize() {
    // 🖥️ Usa window.innerWidth para obtener el ancho actual
    this.isMobile = window.innerWidth <= 768; // 💡 Define tu punto de quiebre aquí
  }

  async colaboradores() {
    
    this.UserInteractionService.showLoading('Cargando...');
    this.param.estado_Proceso = this.param.estado_Proceso.replaceAll(';', ',');
    const payload = {
        first: 0,
        rows: 20,
        sortField: '',
        sortOrder: '',
        filters: {}
      };
    if(this.rolSeleccionado==153){
      this.service.getColaboradoresInterventorPag(JSON.stringify(payload)).subscribe({
        next:async(resp)=>{
          try{
            this.UserInteractionService.dismissLoading();
            this.funcionarios=resp.data.totalRecords
            this.secureStorage.set('colaboradores',this.funcionarios)
          }catch(error){
            console.error("Respuesta: ", error)
            this.UserInteractionService.dismissLoading();
          }
        },error:(err)=>{
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }
      })
    }else{

      this.service.getColaboradoresPag(JSON.stringify(payload)).subscribe({
        next:async(resp)=>{
          try{
            this.UserInteractionService.dismissLoading();
            this.funcionarios=resp.data.totalRecords
            this.secureStorage.set('colaboradores',this.funcionarios)
          }catch(error){
            console.error("Respuesta: ", error)
            this.UserInteractionService.dismissLoading();
          }
        },error:(err)=>{
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }
      })
    }
  }

  
  async params() {
    this.param= await this.moduleService.getParam();
    console.log("param: ",this.param)
    this.service.getCaposFiltro().subscribe({
      next:async(resp)=>{
        try{
          // this.filtros=resp.data.datos;
          this.moduleService.setFiltros(resp.data.datos)
          // this.filtroKeys = Object.keys(this.filtros);
        }catch(error){
          console.error("Respuesta Login: ", error)
        }
      }
    })

    this.service.getNombresFiltros().subscribe({
      next:async(resp)=>{
        try{
          this.filtros=resp.data.datos.nombres_Filtros;
          // this.moduleService.setFiltros(resp.data.datos)
          this.filtroKeys = this.filtros;
        }catch(error){
          console.error("Respuesta Login: ", error)
        }
      }
    })
  }

  async roles(){
    this.service.getRolesUsuario().subscribe({
      next:async(data)=>{
        try {
          const resp=data.data.rolesUsuario
          this.rolesSelec=resp
          const rol = await this.secureStorage.get<number>('rolSeleccionado');
          console.log("rol: ",rol)
          if(rol){
            this.rolSeleccionado = Number(rol)
          }else{
            this.rolSeleccionado=resp[0].id
          }
          await this.menu(this.rolSeleccionado!)
        } catch (error) {
          console.error("Error en listarUsuarios:", error);
        }
      },
      error: (err) => {
        console.error("Error al obtener usuarios:", err);
        this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
      }
    })
  }

  async menu(rol:number){
    this.secureStorage.set('rolSeleccionado',String(this.rolSeleccionado))
    this.service.getMenu(rol).subscribe({
      next:async(data)=>{
        try {
          
          const resp=data.data.menus
          this.menuItems = resp.map((item: any) => ({
            name: item.descripcion,
            href: item.controlador,
            icon: item.imagen,
            accion: item.accion,
            permisos: item.permisos
          }));
          this.menuState.setMenu(this.menuItems);

          await this.router.navigate(['/layout/home']);
          const colaboradoresItem = this.menuItems.find(
            (item) => item.href === '/layout/listado-colaboradores'
          );

          if (colaboradoresItem) {
            await this.colaboradores();
          }
        } catch (error) {
          console.error("Error en listarUsuarios:", error);
        }
      },
      error: (err) => {
        console.error("Error al obtener usuarios:", err);
        this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
      }
    })
  }

  async generarCertificado() {

    this.UserInteractionService.showLoading('Generando certificado...');

    this.service.getGenerarCertificado().subscribe({
      next: async (resp: any) => {

        this.UserInteractionService.dismissLoading();

        const blob = resp.body;

        let fileName = 'Certificado.pdf';

        const contentDisposition =
          resp.headers.get('content-disposition');

        if (contentDisposition) {

          const match =
            contentDisposition.match(/filename="?([^"]+)"?/);

          if (match?.[1]) {
            fileName = match[1];
          }
        }

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();

        window.URL.revokeObjectURL(url);
      },

      error: (err) => {
        this.UserInteractionService.dismissLoading();
        console.error(err);
      }
    });
  }

  async generarDesprendible() {
    
    const params:any = await this.secureStorage.get('params');
    const alert = await this.alertController.create({
        header: 'Desprendible de pago',
        message: 'Selecciona el período del desprendible que deseas descargar.',

        inputs: [
          {
            name: 'anio',
            type: 'number',
            placeholder: 'Año (ej. 2026)',
            value: new Date().getFullYear(),
            attributes: {
              min: 2000,
              max: 2100
            }
          },
          {
            name: 'mes',
            type: 'number',
            placeholder: 'Mes (1 - 12)',
            attributes: {
              min: 1,
              max: 12
            }
          },
          {
            name: 'quincena',
            type: 'number',
            placeholder: 'Quincena (1 o 2)',
            attributes: {
              min: 1,
              max: 2
            }
          }
        ],

        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel'
          },
          {
            text: 'Generar',
            role: 'confirm'
          }
        ]
      });

      await alert.present();

      const { role, data } = await alert.onDidDismiss();

      if (role !== 'confirm') {
        return;
      }

      const parametros = {
        cedula: params.identificacion,
        anio: Number(data.values.anio),
        mes: Number(data.values.mes),
        quincena: Number(data.values.quincena)
      };

      // Validar información
      if (
        !parametros.anio ||
        parametros.anio < 2000 ||
        parametros.anio > 2100 ||
        !Number.isInteger(parametros.mes) ||
        parametros.mes < 1 ||
        parametros.mes > 12 ||
        ![1, 2].includes(parametros.quincena)
      ) {
        this.UserInteractionService.presentAlertActions(
          'Por favor, ingresa un período válido.'
        );
        return;
      }

      this.UserInteractionService.showLoading('Generando desprendible...');

      this.service.getGenerarDesprendible(parametros).subscribe({

        next: async (resp: any) => {

          this.UserInteractionService.dismissLoading();

          const blob = resp.body;

          let fileName = 'Desprendible.pdf';

          const contentDisposition =
            resp.headers.get('content-disposition');

          if (contentDisposition) {
            const match = contentDisposition.match(/filename="?([^"]+)"?/);

            if (match?.[1]) {
              fileName = match[1];
            }
          }

          const url = window.URL.createObjectURL(blob);

          const a = document.createElement('a');
          a.href = url;
          a.download = fileName;
          a.click();

          window.URL.revokeObjectURL(url);
        },

        error: (err) => {
          this.UserInteractionService.dismissLoading();
          console.error(err);
        }

      });
  }

  toggleFiltros(data:any) {
    this.permisosFiltros = data
    this.permisosService.setPermisos(data);
    this.secureStorage.set('permisos',data)
    this.filtrosAbiertos = !this.filtrosAbiertos;
  }

  actualizarFiltros(tipo: string) {
    this.router.navigate(['/layout/actualizacion-filtros'], {
      queryParams: { tipo: tipo},
    }).then(() => {
      // location.reload();
    });
    
  }

  async abrirModalEditarFuncionario(id:number, editar:boolean, data?:any, perfil?:boolean) {
    if(data){
      this.permisosService.setPermisos(data);
      this.secureStorage.set('permisos',data)
    }
    const modal = await this.modalController.create({
      component: ModalEditarFuncionarioPage,
      componentProps: { idColaborador: id, editar: editar, perfil: perfil}
    });

    modal.style.cssText = `
    --height: 90%;
    --max-height: 90%;
    --width: 90%;
    --max-width: 90%;
    --border-radius: 10px;
  `;
    await modal.present();
    await modal.onWillDismiss();
    this.ngOnInit();
  }

  logout(){
    this.router.navigate(['/login'], {}).then(() => {
      localStorage.clear();
      location.reload();
    });
  }

}
