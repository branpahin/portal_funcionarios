import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortalService } from 'src/services/portal.service';
import { ModuleService } from 'src/services/modulos/module.service';
import { ErrorMensajeComponent } from 'src/common/error-mensaje/error-mensaje.component';
import { IONIC_COMPONENTS } from 'src/app/imports/ionic-imports';
import { addIcons } from 'ionicons';
import { add, eye, pencil, close } from 'ionicons/icons';
import { ModalController } from '@ionic/angular';
import { UserInteractionService } from 'src/services/user-interaction-service.service';
import { TypeThemeColor } from 'src/app/enums/TypeThemeColor';
import { ComponenteBusquedaComponent } from 'src/app/components/componente-busqueda/componente-busqueda.component';
import { IAlertAction } from 'src/interfaces/IAlertOptions';
import { PermisosService } from 'src/services/permisos.service';
import { SecureStorageService } from 'src/services/secure-storage.service';

@Component({
  selector: 'app-modal-editar-funcionario',
  templateUrl: './modal-editar-funcionario.page.html',
  styleUrls: ['./modal-editar-funcionario.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ErrorMensajeComponent, IONIC_COMPONENTS],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ModalEditarFuncionarioPage implements OnInit {
  @Input() idColaborador: number|undefined;
  @Input() editar: boolean|undefined;
  @Input() editarCargo: boolean|undefined;
  @Input() perfil: boolean|undefined;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  idCiudad:number=0
  idGerencia:number=0
  param:any
  empleadoForm: FormGroup = new FormGroup({});
  imagenSeleccionada: File | null = null;
  imagenPreview: string | ArrayBuffer | null = null;
  mostrarHijo:boolean=false;
  cargando: boolean = true;
  cargandoHijos: boolean = true;
  camposConfig: any[] = [];
  nivelesEducativos: any[] = [];
  profesiones: any[] = [];
  postgrado: any [] = [];
  tieneHijos: any[] = []
  generos: any[] = [];
  empresas: any[] = [];
  sedes: any[] = [];
  gerencias: any[] = [];
  areas: any[] = [];
  cco: any[] = [];
  cargos: any[] = [];
  tipoNomnina: any[] = [];
  roles: any[] = [];
  tipoDotacion: any[] = [];
  nivelDotacion: any[] = [];
  estados: any[] = [];
  tipoRegistro: any[] = [];
  estadoCivil: any[] = [];
  tipoDocumento: any[] = [];
  rh: any[] = [];
  ciudadTrabajo: any[] = [];
  arl: any[] = [];
  jefes: any[] = [];
  razas: any[] = [];
  rubros:  any[] = [];
  modalidad_Trabajo: any[] = [];
  sexos: any[] = [];
  orientaciones_Sexuales: any[] = [];
  discapacidades: any[] = [];
  apis: any[] = [];
  apis2: any[] = [];
  seleccionados :  any[] = [];
  isModalOpen = false;
  observacionesSolicitud:any;
  
  constructor(private cdRef: ChangeDetectorRef, private fb: FormBuilder, private moduleService:ModuleService, 
    private service:PortalService, private modalCtrl: ModalController, private UserInteractionService: UserInteractionService,
    private secureStorage: SecureStorageService, public permisosService: PermisosService
  ) { 
    addIcons({ pencil, eye, close, add});
    this.formulario();
  }

  async formulario(){
    const rol = await this.secureStorage.get<number>('rolSeleccionado');
    if(rol == 153){
      this.empleadoForm = this.fb.group({
        ID: [0, Validators.required],
        TIPO_IDENTIFICACION : [null, [Validators.required, Validators.maxLength(50)]],
        IDENTIFICACION : ['', [Validators.required, Validators.maxLength(50)]],
        NOMBRES : ['', [Validators.required, Validators.maxLength(50)]],
        APELLIDOS : ['', [Validators.required, Validators.maxLength(50)]],
        GENERO : ['', Validators.required],
        // ID_SEXO : [null,Validators.required],
        // ID_ORIENTACION_SEXUAL: [null,Validators.required],
        // ID_DISCAPACIDAD:[null,Validators.required],
        // ID_RAZA: ['', Validators.required],
        RH : ['', [Validators.required, Validators.maxLength(3)]],
        FECHA_NACIMIENTO : ['', Validators.required],
        ID_NIVEL_EDUCATIVO : [null, Validators.required],
        // ID_PROFESION : [[],Validators.required],
        // ENTIDAD_PREGRADO: ['',Validators.required],
        // ID_POSTGRADO: [[]],
        TELEFONO_CELULAR : ['', [Validators.required, Validators.maxLength(11)]],
        CIUDAD_RESIDENCIA : ['', [Validators.required, Validators.maxLength(50)]],
        DIRECCION_RESIDENCIA : ['', [Validators.required, Validators.maxLength(100)]],
        TIENE_HIJOS : [, [Validators.required, Validators.maxLength(1)]],
        // NOMBRE_CONTACTO : ['', [Validators.required, Validators.maxLength(100)]],
        // TELEFONO_CONTACTO: ['', [Validators.required, Validators.maxLength(11)]],
        // FECHA_INGRESO : ['', Validators.required],
        ID_EMPRESA : [null, Validators.required],
        CIUDAD_TRABAJO : ['', Validators.required],
        ID_SEDE : [null, Validators.required],
        ID_GERENCIA : [null, Validators.required],
        // ID_CCO:[null, Validators.required],
        // ID_AREA : [null, Validators.required],
        // ID_RUBRO : [null, Validators.required],
        ID_CARGO : [null, Validators.required],
        // ID_MODALIDAD_TRABAJO: [null, Validators.required],
        // ID_TIPO_NOMINA : [null, Validators.required],
        // ID_ROL : [null, Validators.required],
        // ID_TIPO_DOTACION : [null, Validators.required],
        // ID_NIVEL_DOTACION : [null, Validators.required],
        // ENTIDAD_POSTGRADO: [''],
        CORREO_PERSONAL : ['', [Validators.required, Validators.email]],
        CORREO_CORPORATIVO: ['', Validators.email],
        FECHA_ACTUALIZACION: ['', Validators.required],
        ESTADO: [],
        ARL : ['', Validators.required],
        ID_ESTADO_CIVIL : [null, Validators.required],
        // ID_JEFE : [null, Validators.required],
        // HIJOS_COLABORADOR_JSON: this.fb.array([]) // Para agregar hijos dinámicamente
      });
    }else{
      this.empleadoForm = this.fb.group({
        ID: [0, Validators.required],
        TIPO_IDENTIFICACION : [null, [Validators.required, Validators.maxLength(50)]],
        IDENTIFICACION : ['', [Validators.required, Validators.maxLength(50)]],
        NOMBRES : ['', [Validators.required, Validators.maxLength(50)]],
        APELLIDOS : ['', [Validators.required, Validators.maxLength(50)]],
        GENERO : ['', Validators.required],
        ID_SEXO : [null, Validators.required],
        ID_ORIENTACION_SEXUAL: [null, Validators.required],
        ID_DISCAPACIDAD:[null, Validators.required],
        ID_RAZA: ['', Validators.required],
        RH : ['', [Validators.required, Validators.maxLength(3)]],
        FECHA_NACIMIENTO : ['', Validators.required],
        ID_NIVEL_EDUCATIVO : [null, Validators.required],
        ID_PROFESION : [[]],
        ID_PROFESION_ESCOGIDA: [''],
        ENTIDAD_PREGRADO: ['', Validators.required],
        ID_POSTGRADO: [[]],
        ID_POSTGRADO_ESCOGIDA: [''],
        TELEFONO_CELULAR : ['', [Validators.required, Validators.maxLength(11)]],
        CIUDAD_RESIDENCIA : ['', [Validators.required, Validators.maxLength(50)]],
        DIRECCION_RESIDENCIA : ['', [Validators.required, Validators.maxLength(100)]],
        TIENE_HIJOS : [, [Validators.required, Validators.maxLength(1)]],
        NOMBRE_CONTACTO : ['', [Validators.required, Validators.maxLength(100)]],
        TELEFONO_CONTACTO: ['', [Validators.required, Validators.maxLength(11)]],
        FECHA_INGRESO : ['', Validators.required],
        ID_EMPRESA : [, Validators.required],
        CIUDAD_TRABAJO : ['', Validators.required],
        ID_SEDE : [null, Validators.required],
        ID_GERENCIA : [null, Validators.required],
        ID_CCO:[null, Validators.required],
        ID_AREA : [null, Validators.required],
        ID_RUBRO : [null, Validators.required],
        ID_CARGO : [null, Validators.required],
        ID_MODALIDAD_TRABAJO: [null],
        ID_TIPO_NOMINA : [null, Validators.required],
        ID_ROL : [null, Validators.required],
        ID_TIPO_DOTACION : [null, Validators.required],
        ID_NIVEL_DOTACION : [null, Validators.required],
        ENTIDAD_POSTGRADO: [''],
        CORREO_PERSONAL : ['', [Validators.required, Validators.email]],
        CORREO_CORPORATIVO: ['', Validators.required],
        PAZ_SALVO_ACTIVOS: [''],
        ENTREGA_TARJETA_INGRESO: [''],
        CAMBIO_CARGO: [''],
        FECHA_ACTUALIZACION: ['', Validators.required],
        ESTADO: [],
        ARL : ['', Validators.required],
        ID_ESTADO_CIVIL : [null, Validators.required],
        ID_JEFE : [null, Validators.required],
        APLICACIONES : [null,Validators.required],
        HIJOS_COLABORADOR_JSON: this.fb.array([]) // Para agregar hijos dinámicamente
      });
    }
  }

  convertirClavesMayus(obj: any): any {
    const nuevoObj: any = {};
    Object.keys(obj).forEach(key => {
      nuevoObj[key.toUpperCase()] = obj[key];
    });
    return nuevoObj;
  }

  async ngOnInit() {
    
    await this.colaboradores();
    await this.aplicativos();
    this.cdRef.detectChanges();
  }

  ngAfterViewInit() {
    this.cdRef.detectChanges();
  }

  async abrirModal(label:string, options:any, displayProperty:string, multiple:boolean, multipleLista?:boolean) {
    let datos = await this.getDataSeleccion(label, options);
    if(multipleLista){
      datos = this.seleccionados
    }
    console.log("multipleLista: ",multipleLista)
    const modal = await this.modalCtrl.create({
      component: ComponenteBusquedaComponent,
      componentProps: {
        label: label,
        options: options,
        selec:datos,
        displayProperty: displayProperty,
        multiple: multiple,
        multipleLista: multipleLista
      },
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      console.log("data: ",data)
      if (multiple) {
        const idsSeleccionados = data.map((item: any) => item.id);
        this.empleadoForm.get(label)?.setValue(idsSeleccionados);
        this.seleccionados = data
      } else {
         if (label === 'RH') {
          this.empleadoForm.get(label)?.setValue(data.descripcion);
        } else if(label === 'CIUDAD_TRABAJO'){
          this.empleadoForm.get(label)?.setValue(data.id);
          this.idCiudad=data.id
          this.gerencia(data.id)
        } else if(label === 'ID_GERENCIA'){
          this.empleadoForm.get(label)?.setValue(data.id);
          this.area(this.idCiudad,data.id)
          this.idGerencia=data.id
        } else if(label === 'ID_AREA'){
          this.empleadoForm.get(label)?.setValue(data.id);
          this.CCO(this.idCiudad,this.idGerencia,data.id)
        }
        else {
          this.empleadoForm.get(label)?.setValue(data.id);
        }
      }
    }

    this.isModalOpen = false;
  }

   async gerencia(idCiudad:number){
    this.UserInteractionService.showLoading('Consultando...');
    this.service.getGerencias(idCiudad).subscribe({
        next:async(resp)=>{
          try{
            this.gerencias =resp.data.datos.gerencias
            this.param['gerencias'] = [...this.gerencias];
            this.UserInteractionService.dismissLoading();
          }catch(error){
            console.error("Respuesta Login: ", error)
            this.UserInteractionService.dismissLoading();
          }
        },error:(err)=>{
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }

      })
  }

  async area(idCiudad:number, idGerencia:number){
    this.UserInteractionService.showLoading('Consultando...');
    this.service.getAreas(idCiudad, idGerencia).subscribe({
        next:async(resp)=>{
          try{
            this.areas =resp.data.datos.areas
            this.param['areas'] = [...this.areas];
            this.UserInteractionService.dismissLoading();
          }catch(error){
            console.error("Respuesta Login: ", error)
            this.UserInteractionService.dismissLoading();
          }
        },error:(err)=>{
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }

      })
  }

  async CCO(idCiudad:number, idGerencia:number, idArea:number){
    this.UserInteractionService.showLoading('Consultando...');
    this.service.getCCO(idCiudad,idGerencia,idArea).subscribe({
        next:async(resp)=>{
          try{
            this.cco =resp.data.datos.areas
            this.UserInteractionService.dismissLoading();
          }catch(error){
            console.error("Respuesta ", error)
            this.UserInteractionService.dismissLoading();
          }
        },error:(err)=>{
          this.UserInteractionService.dismissLoading();
          console.error("Respuesta", err.error.data.mensaje || err.error.data.error )
          // this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }

      })
  }
  
  async getDataSeleccion(label:string, opcion:any) {
    const id = this.empleadoForm.get(label)?.value;
    if(label=='RH'){
      const data = opcion.find((g:any) => g.descripcion === id);
      return data || '';
    } else if(Array.isArray(id)) {
      const descripciones = id
        .map((id: number) => opcion.find((o: any) => o.id === id))
        .filter(desc => !!desc); // Elimina undefined si no encuentra alguna
      return descripciones;
    }
    else{
      const data = opcion.find((g:any) => g.id === id);
      return data || '';
    }
  }

  getGeneroDescripcion(label:string, opcion:any): string {
    const id = this.empleadoForm.get(label)?.value;
    if(label=='RH'){
      const data = opcion.find((g:any) => g.descripcion === id);
      return data?.descripcion || '';
    } else if(Array.isArray(id)) {
      const descripciones = id
        .map((id: number) => opcion.find((o: any) => o.id === id)?.descripcion)
        .filter(desc => !!desc); // Elimina undefined si no encuentra alguna
      return descripciones.join(', ');
    } else{
      const data = opcion.find((g:any) => g.id === id);
      return data?.descripcion || '';
    }
  }



  getListaSeleccion(label: string, opciones: any[]): string[] {
    const valor = this.empleadoForm.get(label)?.value;

    if (!Array.isArray(valor)) return [];
    else if(label=='APLICACIONES'){
      return valor
        .map((id: number) => opciones.find((o: any) => o.id === id)?.aplicacion)
        .filter(desc => !!desc);
    }else{
      return valor
        .map((id: number) => opciones.find((o: any) => o.id === id)?.descripcion)
        .filter(desc => !!desc);
    }

  }

  async actualizarEstadoFormulario() {
    if (this.editar) {
      this.empleadoForm.enable();
    } else {
      this.empleadoForm.disable();
    }
  }

  async aplicativos(id?:number){
    this.UserInteractionService.showLoading('Consultando aplicativos...');
    this.service.getGetAplicativos(id).subscribe({
      next:async(resp)=>{
        try{
          if(id){
            this.apis2=resp.data.datos.aplicativos
          }else{
            this.apis=resp.data.datos.aplicativos
          }
          this.UserInteractionService.dismissLoading();
        }catch(error){
          this.UserInteractionService.dismissLoading();
        }
      },error:(err)=>{
        this.UserInteractionService.dismissLoading();
        console.error(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
      }
    })
  }

  async colaboradores() {
    this.UserInteractionService.showLoading('Cargando...');
    const rol = await this.secureStorage.get<number>('rolSeleccionado');
    if(this.idColaborador){
      
      if(rol == 153){
        this.service.getInfoColaboradoresInterventor(this.idColaborador).subscribe({
          next:async(resp)=>{
            try{
              const datos = resp.data.datos;
              await this.consultaEstados(Number(datos.estado))
              if(datos.foto){
                this.imagenPreview = `data:image/png;base64,${datos.foto}`;
              }
              datos.iD_PROFESION = this.convertirStringArray(datos.iD_PROFESION);
              datos.iD_POSTGRADO = this.convertirStringArray(datos.iD_POSTGRADO);
              datos.aplicaciones = this.convertirStringArray(datos.aplicaciones);
              this.observacionesSolicitud = datos.observaciones
              this.idCiudad = datos.ciudaD_TRABAJO
              if(datos.ciudaD_TRABAJO && datos.iD_GERENCIA && datos.iD_AREA){
                await this.CCO(datos.ciudaD_TRABAJO,datos.iD_GERENCIA, datos.iD_AREA);
              }
              this.empleadoForm.patchValue(this.convertirClavesMayus(datos));
              const hijosFormArray = this.empleadoForm.get('HIJOS_COLABORADOR_JSON') as FormArray;
              hijosFormArray.clear();

              (resp.data.datos.hijoS_COLABORADOR || []).forEach((hijo: any) => {
                const hijoFormGroup = this.fb.group({
                  ID: [hijo.id],
                  ID_COLABORADOR: [hijo.iD_COLABORADOR],
                  NOMBRE_COMPLETO: [hijo.nombrE_COMPLETO],
                  EDAD: [hijo.edad],
                  FECHA_NACIMIENTO: [hijo.fechA_NACIMIENTO],
                  GENERO: [hijo.genero],
                  RH: [hijo.rh],
                  AñO_NACIMIENTO: [hijo.anO_NACIMIENTO],
                  MES_NACIMIENTO: [hijo.meS_NACIMIENTO],
                  DIA_NACIMIENTO: [hijo.diA_NACIMIENTO],
                  DOCUMENTO: [hijo.documento],
                  ID_TP_DOCUMENTO: [hijo.iD_TP_DOCUMENTO],
                });

                // ✅ Deshabilitar todo el grupo hijo
                // hijoFormGroup.disable();

                hijosFormArray.push(hijoFormGroup);
              });

              // ✅ Mostrar formulario completo (incluye campos deshabilitados)

              // Obtener claves de hijos (opcional)
              const clavesHijos = Object.keys(hijosFormArray.controls[0]?.value || {});

              // ✅ Usa getRawValue() también aquí si necesitas recorrer el formulario completo
              const formCompleto = this.empleadoForm.getRawValue();
              Object.keys(formCompleto).forEach((key) => {
                if (key !== 'HIJOS_COLABORADOR_JSON') {
                  this.selec(key, 'idPadre');
                }
              });

              // Recorrer hijos normalmente
              for (let hijo of formCompleto.HIJOS_COLABORADOR_JSON || []) {
                Object.keys(hijo).forEach((key) => {
                  this.selec(key);
                });
              }
              this.UserInteractionService.dismissLoading()

            }catch(error){
              console.error("Respuesta Login: ", error)
              this.UserInteractionService.dismissLoading()
            }
          },error:(err)=>{
            this.UserInteractionService.dismissLoading()
            this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
          }
        })
      } else{
        this.service.getInfoColaboradores(this.idColaborador).subscribe({
          next:async(resp)=>{
            try{

              // Llena el FormArray de hijos
              const datos = resp.data.datos;
              await this.consultaEstados(Number(datos.estado))
              if(datos.foto){
                this.imagenPreview = `data:image/png;base64,${datos.foto}`;
              }
              datos.iD_PROFESION = this.convertirStringArray(datos.iD_PROFESION);
              datos.iD_POSTGRADO = this.convertirStringArray(datos.iD_POSTGRADO);
              datos.aplicaciones = this.convertirStringArray(datos.aplicaciones);
              this.observacionesSolicitud = datos.observaciones
              this.idCiudad = datos.ciudaD_TRABAJO
              if(datos.ciudaD_TRABAJO && datos.iD_GERENCIA && datos.iD_AREA){
                await this.CCO(datos.ciudaD_TRABAJO,datos.iD_GERENCIA, datos.iD_AREA);
              }
              // Luego aplicas patchValue con las claves en mayúscula si es necesario
              this.empleadoForm.patchValue(this.convertirClavesMayus(datos));
              const hijosFormArray = this.empleadoForm.get('HIJOS_COLABORADOR_JSON') as FormArray;
              hijosFormArray.clear();

              (resp.data.datos.hijoS_COLABORADOR || []).forEach((hijo: any) => {
                const hijoFormGroup = this.fb.group({
                  ID: [hijo.id],
                  ID_COLABORADOR: [hijo.iD_COLABORADOR],
                  NOMBRE_COMPLETO: [hijo.nombrE_COMPLETO],
                  EDAD: [hijo.edad],
                  FECHA_NACIMIENTO: [hijo.fechA_NACIMIENTO],
                  GENERO: [hijo.genero],
                  RH: [hijo.rh],
                  AñO_NACIMIENTO: [hijo.anO_NACIMIENTO],
                  MES_NACIMIENTO: [hijo.meS_NACIMIENTO],
                  DIA_NACIMIENTO: [hijo.diA_NACIMIENTO],
                  DOCUMENTO: [hijo.documento],
                  ID_TP_DOCUMENTO: [hijo.iD_TP_DOCUMENTO],
                });

                // ✅ Deshabilitar todo el grupo hijo
                // hijoFormGroup.disable();

                hijosFormArray.push(hijoFormGroup);
              });

              // ✅ Mostrar formulario completo (incluye campos deshabilitados)

              // Obtener claves de hijos (opcional)
              const clavesHijos = Object.keys(hijosFormArray.controls[0]?.value || {});

              // ✅ Usa getRawValue() también aquí si necesitas recorrer el formulario completo
              const formCompleto = this.empleadoForm.getRawValue();
              Object.keys(formCompleto).forEach((key) => {
                if (key !== 'HIJOS_COLABORADOR_JSON') {
                  this.selec(key, 'idPadre');
                }
              });

              // Recorrer hijos normalmente
              for (let hijo of formCompleto.HIJOS_COLABORADOR_JSON || []) {
                Object.keys(hijo).forEach((key) => {
                  this.selec(key);
                });
              }
              this.UserInteractionService.dismissLoading()

            }catch(error){
              console.error("Respuesta Login: ", error)
              this.UserInteractionService.dismissLoading()
            }
          },error:(err)=>{
            this.UserInteractionService.dismissLoading()
            this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
          }
        })
      }
    }else{
      // if(rol == 236){
        this.service.getInfoColaboradoresUsuario().subscribe({
          next:async(resp)=>{
            try{

              // Llena el FormArray de hijos
              const datos = resp.data.datos;
              await this.consultaEstados(Number(datos.estado))
              if(datos.foto){
                this.imagenPreview = `data:image/png;base64,${datos.foto}`;
              }
              datos.iD_PROFESION = this.convertirStringArray(datos.iD_PROFESION);
              datos.iD_POSTGRADO = this.convertirStringArray(datos.iD_POSTGRADO);
              datos.aplicaciones = this.convertirStringArray(datos.aplicaciones);
              this.observacionesSolicitud = datos.observaciones
              this.idCiudad = datos.ciudaD_TRABAJO
              if(datos.ciudaD_TRABAJO && datos.iD_GERENCIA && datos.iD_AREA){
                await this.CCO(datos.ciudaD_TRABAJO,datos.iD_GERENCIA, datos.iD_AREA);
              }
              // Luego aplicas patchValue con las claves en mayúscula si es necesario
              this.empleadoForm.patchValue(this.convertirClavesMayus(datos));
              const hijosFormArray = this.empleadoForm.get('HIJOS_COLABORADOR_JSON') as FormArray;
              hijosFormArray.clear();

              (resp.data.datos.hijoS_COLABORADOR || []).forEach((hijo: any) => {
                const hijoFormGroup = this.fb.group({
                  ID: [hijo.id],
                  ID_COLABORADOR: [hijo.iD_COLABORADOR],
                  NOMBRE_COMPLETO: [hijo.nombrE_COMPLETO],
                  EDAD: [hijo.edad],
                  FECHA_NACIMIENTO: [hijo.fechA_NACIMIENTO],
                  GENERO: [hijo.genero],
                  RH: [hijo.rh],
                  AñO_NACIMIENTO: [hijo.anO_NACIMIENTO],
                  MES_NACIMIENTO: [hijo.meS_NACIMIENTO],
                  DIA_NACIMIENTO: [hijo.diA_NACIMIENTO],
                  DOCUMENTO: [hijo.documento],
                  ID_TP_DOCUMENTO: [hijo.iD_TP_DOCUMENTO],
                });

                // ✅ Deshabilitar todo el grupo hijo
                // hijoFormGroup.disable();

                hijosFormArray.push(hijoFormGroup);
              });

              // ✅ Mostrar formulario completo (incluye campos deshabilitados)

              // Obtener claves de hijos (opcional)
              const clavesHijos = Object.keys(hijosFormArray.controls[0]?.value || {});

              // ✅ Usa getRawValue() también aquí si necesitas recorrer el formulario completo
              const formCompleto = this.empleadoForm.getRawValue();
              Object.keys(formCompleto).forEach((key) => {
                if (key !== 'HIJOS_COLABORADOR_JSON') {
                  this.selec(key, 'idPadre');
                }
              });

              // Recorrer hijos normalmente
              for (let hijo of formCompleto.HIJOS_COLABORADOR_JSON || []) {
                Object.keys(hijo).forEach((key) => {
                  this.selec(key);
                });
              }
              this.UserInteractionService.dismissLoading()

            }catch(error){
              console.error("Respuesta Login: ", error)
              this.UserInteractionService.dismissLoading()
            }
          },error:(err)=>{
            this.UserInteractionService.dismissLoading()
            this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
          }
        })
      // }
    }
  }

  async consultaEstados(estado:number) {
    
    this.UserInteractionService.showLoading('Cargando...');
    const rol = Number(await this.secureStorage.get('rolSeleccionado'));
    this.service.getCamposEstado(estado, rol).subscribe({
      next:async(resp)=>{
        try{
          this.camposConfig=resp.data.datos.listadoCampos
          await this.aplicarConfiguracionCampos();
          this.UserInteractionService.dismissLoading();
        }catch(error){
          this.UserInteractionService.dismissLoading();
        }
      },error:(err)=>{
        this.UserInteractionService.dismissLoading();
        this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
      }
    })
  }

  getCampoConfig(nombreCampo: string) {
    const existeControl = this.empleadoForm.get(nombreCampo);
    if (!existeControl && nombreCampo!='FOTO') {
      // Si no existe, no intentamos remover ni deshabilitar nada
      return { visible: false, editable: false, required: false };
    }
    const campo = this.camposConfig.find(
      c => c.campo.toLowerCase() === nombreCampo.toLowerCase()
    );

    if (!campo) {
      const control = this.empleadoForm.get(nombreCampo);
      this.empleadoForm.removeControl(nombreCampo);
      if(control){
          control.disable({ emitEvent: false });
      }
      return { visible: false, editable: false, required: false };
    }

    const control = this.empleadoForm.get(campo.campo);

    if (control) {
      if (campo.activo !== 'S') {
          this.empleadoForm.removeControl(campo.campo);
          control.disable({ emitEvent: false });
      } if (campo.modificable === 'N') {
          control.enable({ emitEvent: false }); 
          control.markAsTouched({ onlySelf: true }); 
        } else {
          control.enable({ emitEvent: false });
        }
    }

    // Existe → definimos visibilidad y edición
    return {
      visible: campo.activo.toUpperCase() === 'S',
      editable: campo.modificable.toUpperCase() === 'S',
      required: this.esRequerido(nombreCampo)
    };
  }

  async aplicarConfiguracionCampos() {
    this.camposConfig.forEach(c => {
      const control = this.empleadoForm.get(c.campo);
      if (control) {
        if (c.activo.toUpperCase() !== 'S') {
          this.empleadoForm.removeControl(c.campo);
          control.disable({ emitEvent: false });
        } else {
          if (c.modificable.toUpperCase() === 'N') {
            control.enable({ emitEvent: false }); 
            control.markAsTouched({ onlySelf: true }); 
          } else {
            control.enable({ emitEvent: false });
          }
        }
      }
    });
    this.cargando = false;
    this.cargandoHijos = false;
  }

  // Ejemplo: si el campo está en el formulario y es requerido por defecto
  private esRequerido(nombreCampo: string): boolean {
    const control = this.empleadoForm.get(nombreCampo);
    if (!control) return false;
    return control.hasValidator(Validators.required);
  }

  convertirStringArray(cadena: any): number[] {
    try {
      if (typeof cadena === 'string') {
        const arr = JSON.parse(cadena);
        return Array.isArray(arr) ? arr.map(Number) : [];
      }
      return Array.isArray(cadena) ? cadena : [];
    } catch {
      return [];
    }
  }

  get fechaNacimientoControl(): FormControl {
    return this.empleadoForm.get('FECHA_NACIMIENTO') as FormControl;
  }

  get fechaFechaIngresoControl(): FormControl {
    return this.empleadoForm.get('FECHA_INGRESO') as FormControl;
  }

  get mostrarChecklistApps(): boolean {
    return Number(this.empleadoForm.get('ESTADO')?.value) >= 5;
  }

  get aplicacionesChecklist(): any[] {
    return this.empleadoForm.get('APLICACIONES')?.value ?? [];
  }

  onTogglePermiso(app: any, ev: CustomEvent) {
    const checked = ev.detail.checked;
    if ((app.permisO_OTORGADO === 1) === checked) return; // evita sets innecesarios

    const ctrl = this.empleadoForm.get('APLICACIONES');
    const nuevo = (ctrl?.value ?? []).map((a: any) =>
      a.id === app.id ? { ...a, permisO_OTORGADO: checked ? 1 : 0 } : a
    );
    ctrl?.setValue(nuevo);
    ctrl?.markAsDirty();
  }

  trackById = (_: number, app: any) => app.id;

  getFechaHijoControl(index: number): FormControl {
    const hijoFormGroup = this.HIJOS_COLABORADOR_JSON.at(index) as FormGroup;
    return hijoFormGroup.get('FECHA_NACIMIENTO') as FormControl; // ¡Asegúrate de que el nombre del campo coincida!
  }


  async selec(lista:string, dato?:string){
    this.param= await this.moduleService.getFiltros();
    if (lista === 'ID_NIVEL_EDUCATIVO') {
      lista = 'nivelEducativo'
      this.nivelesEducativos = this.param[lista] || [];
    } else if (lista === 'ID_PROFESION') {
      lista = 'profesiones'
      this.profesiones = this.param[lista] || [];
    } else if (lista === 'ID_POSTGRADO') {
      lista = 'profesiones';
      this.postgrado = this.param[lista] || [];
    } else if (lista === 'GENERO') {
      lista = 'generos'
      this.generos = this.param[lista] || [];
    } else if (lista === 'ID_SEXO') {
      lista = 'sexos'
      this.sexos = this.param[lista] || [];
    } else if (lista === 'ID_ORIENTACION_SEXUAL') {
      lista = 'orientaciones_Sexuales'
      this.orientaciones_Sexuales = this.param[lista] || [];
    } else if (lista === 'ID_DISCAPACIDAD') {
      lista = 'discapacidades'
      this.discapacidades = this.param[lista] || [];
    } else if (lista === 'ID_RAZA') {
      lista = 'razas'
      this.razas = this.param[lista] || [];
    } else if (lista === 'TIENE_HIJOS') {
      lista = 'tieneHijos'
      this.tieneHijos = this.param[lista] || [];
    } else if (lista === 'ID_EMPRESA') {
      lista = 'empresas'
      this.empresas = this.param[lista] || [];
    } else if (lista === 'ID_SEDE') {
      lista = 'sedes'
      this.sedes = this.param[lista] || [];
    } else if (lista === 'ID_GERENCIA') {
      lista = 'gerencias'
      this.gerencias = this.param[lista] || [];
    } else if (lista === 'ID_AREA') {
      lista = 'areas'
      this.areas = this.param[lista] || [];
    } else if (lista === 'ID_CARGO') {
      lista = 'cargos'
      this.cargos = this.param[lista] || [];
    } else if (lista === 'ID_TIPO_NOMINA') {
      lista = 'tipoNomnina'
      this.tipoNomnina = this.param[lista] || [];
    } else if (lista === 'ID_ROL') {
      lista = 'roles'
      this.roles = this.param[lista] || [];
    } else if (lista === 'ID_TIPO_DOTACION') {
      lista = 'tipoDotacion'
      this.tipoDotacion = this.param[lista] || [];
    } else if (lista === 'ID_NIVEL_DOTACION') {
      lista = 'nivelDotacion'
      this.nivelDotacion = this.param[lista] || [];
    } else if (lista === 'estados') {
      this.estados = this.param[lista] || [];
    } else if (lista === 'ID_TIPO_REGISTRO') {
      lista = 'tipoRegistro'
      this.tipoRegistro = this.param[lista] || [];
    } else if (lista === 'ID_ESTADO_CIVIL') {
      lista = 'estadoCivil'
      this.estadoCivil = this.param[lista] || [];
    } else if (lista === 'ID_TP_DOCUMENTO' && dato !='idPadre') {
      lista = 'tipoIdentificacion'
      
      this.tipoDocumento = this.param[lista] || [];
    } else if (lista === 'TIPO_IDENTIFICACION' && dato =='idPadre') {
      lista = 'tipoIdentificacion'
      this.tipoDocumento = this.param[lista] || [];
    } else if (lista === 'RH' && dato =='idPadre') {
      lista = 'rh'
      this.rh = this.param[lista] || [];
    } else if (lista === 'RH' && dato !='idPadre') {
      lista = 'rh'
      this.rh = this.param[lista] || [];
    } else if (lista === 'ARL') {
      lista = 'arl'
      this.arl = this.param[lista] || [];
    } else if (lista === 'CIUDAD_TRABAJO') {
      lista = 'ciudadTrabajo'
      this.ciudadTrabajo = this.param[lista] || [];
    } else if (lista === 'ID_JEFE') {
      lista = 'jefes'
      this.jefes = this.param[lista] || [];
    } else if (lista === 'ID_RUBRO') {
      lista = 'rubros'
      this.rubros = this.param[lista] || [];
    } else if (lista === 'ID_MODALIDAD_TRABAJO') {
      lista = 'modalidad_Trabajo'
      this.modalidad_Trabajo = this.param[lista] || [];
    } 
    
  }


  hijoForm(): FormGroup {
    return this.fb.group({
      ID: [0],
      ID_COLABORADOR: [0],
      NOMBRE_COMPLETO: ['', Validators.required],
      EDAD: ['', Validators.required],
      FECHA_NACIMIENTO: ['', Validators.required],
      GENERO: ['', Validators.required],
      RH: ['', Validators.required],
      AñO_NACIMIENTO: [''],
      MES_NACIMIENTO: [''],
      DIA_NACIMIENTO: [''],
      DOCUMENTO: ['', Validators.required],
      ID_TP_DOCUMENTO: [0, Validators.required]
    });
  }

  validadorListas(){

  }

  get HIJOS_COLABORADOR_JSON(): FormArray {
    return this.empleadoForm.get('HIJOS_COLABORADOR_JSON') as FormArray;
  }

  mostrarError(fieldName: string): boolean {
    const control = this.empleadoForm.get(fieldName);
    return control?.invalid && control?.touched ? true : false;
  }

  agregarHijo() {
    this.HIJOS_COLABORADOR_JSON.push(this.hijoForm());
  }

  eliminarHijo(index: number) {
    this.HIJOS_COLABORADOR_JSON.removeAt(index);
  }

  motrarHijos(){
    this.mostrarHijo=!this.mostrarHijo
    this.cargandoHijos=true
  }

  onFechaNacimientoChange(event: any) {
    const fechaCompleta = new Date(event.detail.value);
    const fechaSinHora = fechaCompleta.toISOString().split('T')[0]; // Formato YYYY-MM-DD
    
    this.empleadoForm.patchValue({
      FECHA_NACIMIENTO: fechaSinHora
    });
  }

  onFechaNacimientoHijoChange(event: any, index: number) {
    const fechaCompleta = new Date(event.detail.value);
    const fechaSinHora = fechaCompleta.toISOString().split('T')[0]; // Formato YYYY-MM-DD

    this.HIJOS_COLABORADOR_JSON.at(index).get('FECHA_NACIMIENTO')?.setValue(fechaSinHora);
  }

  onFechaIngresoChange(event: any) {
    const fechaCompleta = new Date(event.detail.value);
    const fechaSinHora = fechaCompleta.toISOString().split('T')[0]; // Formato YYYY-MM-DD
    
    this.empleadoForm.patchValue({
      FECHA_INGRESO: fechaSinHora
    });
  }

  onFechaActualizacionChange(event: any) {
    const fechaCompleta = new Date(event.detail.value);
    const fechaSinHora = fechaCompleta.toISOString().split('T')[0]; // Formato YYYY-MM-DD
    
    this.empleadoForm.patchValue({
      FECHA_ACTUALIZACION: fechaSinHora
    });
  }

  async guardarEmpleado() {
    const rol = await this.secureStorage.get<number>('rolSeleccionado');
    if(this.editarCargo){
      await this.enviarEditarCargo();
    }else if(this.perfil){
      await this.enviarActualizacionPerfil();
    }
    else if (this.empleadoForm.invalid) {
      this.empleadoForm.markAllAsTouched();
      return;
    }
    else if (this.empleadoForm.valid) {
      if(rol==153){
        await this.enviarColaboradorInterventor();
      }else{
        await this.enviarColaborador();
      }
    
    }
  }

  async enviarActualizacionPerfil(){
    const {
      TIPO_IDENTIFICACION,
      IDENTIFICACION,
      NOMBRES,
      APELLIDOS,
      GENERO,
      RH,
      FECHA_NACIMIENTO,
      TELEFONO_CELULAR,
      CIUDAD_RESIDENCIA,
      DIRECCION_RESIDENCIA,
      TIENE_HIJOS,
      ID_ESTADO_CIVIL,
      CORREO_PERSONAL,
      NOMBRE_CONTACTO,
      TELEFONO_CONTACTO,
      HIJOS_COLABORADOR_JSON,
      ID
    } = this.empleadoForm.getRawValue();

    const formData = {
      tipO_IDENTIFICACION: TIPO_IDENTIFICACION,
      identificacion: IDENTIFICACION,
      nombres: NOMBRES,
      apellidos: APELLIDOS,
      genero: GENERO,
      rh: RH,
      fechA_NACIMIENTO: FECHA_NACIMIENTO,
      telefonO_CELULAR: TELEFONO_CELULAR,
      ciudaD_RESIDENCIA: CIUDAD_RESIDENCIA,
      direccioN_RESIDENCIA: DIRECCION_RESIDENCIA,
      tienE_HIJOS: TIENE_HIJOS,
      iD_ESTADO_CIVIL: ID_ESTADO_CIVIL,
      correO_PERSONAL: CORREO_PERSONAL,
      nombrE_CONTACTO: NOMBRE_CONTACTO,
      telefonO_CONTACTO: TELEFONO_CONTACTO,
      hijoS_COLABORADOR_JSON: JSON.stringify(HIJOS_COLABORADOR_JSON),
      iD_USUARIO: ID
    };
    this.UserInteractionService.showLoading('Guardando...');
      this.service.putActualizarPerfilColaborador(formData).subscribe({
        next: async (resp) => {
          try {
            this.UserInteractionService.dismissLoading();
            this.UserInteractionService.presentToast('Usuario editado con exito',TypeThemeColor.SUCCESS);
            this.cerrarModal();
            
          } catch (error) {
            console.error("Error al procesar respuesta:", error);
            this.UserInteractionService.dismissLoading();
            this.cerrarModal();
          }
        },
        error: (err) => {
          console.error("Error al enviar formulario:", err.error.data.mensaje || err.error.data.error );
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
          this.cerrarModal();
        }
      });
  }

  async enviarEditarCargo(){
    const formData = {
      id:this.empleadoForm.get('ID')?.value ,
      iD_EMPRESA: this.empleadoForm.get('ID_EMPRESA')?.value,
      ciudaD_TRABAJO: this.empleadoForm.get('CIUDAD_TRABAJO')?.value,
      iD_SEDE: this.empleadoForm.get('ID_SEDE')?.value,
      iD_GERENCIA: this.empleadoForm.get('ID_GERENCIA')?.value,
      iD_CCO: this.empleadoForm.get('ID_CCO')?.value,
      iD_AREA: this.empleadoForm.get('ID_AREA')?.value,
      iD_RUBRO: this.empleadoForm.get('ID_RUBRO')?.value,
      iD_CARGO: this.empleadoForm.get('ID_CARGO')?.value,
      iD_TIPO_NOMINA: this.empleadoForm.get('ID_TIPO_NOMINA')?.value,
      iD_ROL: this.empleadoForm.get('ID_ROL')?.value,
      iD_TIPO_DOTACION: this.empleadoForm.get('ID_TIPO_DOTACION')?.value,
      iD_NIVEL_DOTACION: this.empleadoForm.get('ID_NIVEL_DOTACION')?.value,
      arl: this.empleadoForm.get('ARL')?.value,
      iD_JEFE: this.empleadoForm.get('ID_JEFE')?.value,
      iD_USUARIO: this.empleadoForm.get('ID')?.value
    };
    this.UserInteractionService.showLoading('Guardando...');
      this.service.putActualizarCargoColaborador(formData).subscribe({
        next: async (resp) => {
          try {
            this.UserInteractionService.dismissLoading();
            this.UserInteractionService.presentToast('Usuario editado con exito',TypeThemeColor.SUCCESS);
            this.cerrarModal();
            
          } catch (error) {
            console.error("Error al procesar respuesta:", error);
            this.UserInteractionService.dismissLoading();
            this.cerrarModal();
          }
        },
        error: (err) => {
          console.error("Error al enviar formulario:", err.error.data.mensaje || err.error.data.error );
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
          this.cerrarModal();
        }
      });
  }

  async enviarColaboradorInterventor(){
    const hoy = new Date();
    const fechaFormateada = hoy.toISOString().split('T')[0]; // Formato YYYY-MM-DD
  
    this.empleadoForm.patchValue({
      FECHA_ACTUALIZACION: fechaFormateada
    });
    const formData = new FormData();

    // Object.keys(this.empleadoForm.value).forEach((key) => {
    //   if (
    //     this.empleadoForm.value[key] !== null &&
    //     this.empleadoForm.value[key] !== undefined &&
    //     key !== 'HIJOS_COLABORADOR_JSON' && 
    //     key !== 'ID_PROFESION' &&
    //     key !== 'ID_POSTGRADO' && 
    //     key !== 'APLICACIONES'
    //   ) {
    //     formData.append(key, this.empleadoForm.value[key]);
    //   }
    // });

    // // HIJOS_COLABORADOR_JSON
    // const hijosJson = JSON.stringify(this.HIJOS_COLABORADOR_JSON.value);
    // formData.append('HIJOS_COLABORADOR_JSON', hijosJson);

    // // ID_PROFESION uno por uno
    
  
    // const profesionesSeleccionadas: number[] = this.empleadoForm.get('ID_PROFESION')?.value || [];
    // profesionesSeleccionadas.forEach((id: number) => {
    //   formData.append('ID_PROFESION', id.toString());
    // });

    // const postgradoSeleccionadas: number[] = this.empleadoForm.get('ID_POSTGRADO')?.value || [];
    // postgradoSeleccionadas.forEach((id: number) => {
    //   formData.append('ID_POSTGRADO', id.toString());
    // });
    // const aplicacionesSeleccionadas: number[] = this.empleadoForm.get('APLICACIONES')?.value || [];
    // aplicacionesSeleccionadas.forEach((id: number) => {
    //   formData.append('APLICACIONES', id.toString());
    // });
    
    if (this.imagenSeleccionada) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');

          if (ctx) {
            ctx.drawImage(img, 0, 0);

            // Convertimos a Blob en formato JPEG
            canvas.toBlob(async (blob) => {
              if (blob) {
                const jpgFile = new File([blob], 'imagen.jpg', { type: 'image/jpeg' });

                // 🔹 Crear nuevo FormData en el formato requerido
                const nuevoFormData = new FormData();
                nuevoFormData.append('ESTADO', formData.get('ESTADO') || '');
                nuevoFormData.append('Foto', jpgFile);

                // Construir ModeloJson manteniendo arrays si hay claves repetidas
                const modelo: any = {};
                formData.forEach((valor, clave) => {
                  if (clave !== 'foto') {
                    // if(clave!=='ID_POSTGRADO' && clave!=='ID_PROFESION' && clave!=='APLICACIONES'){
                    //   if (modelo[clave]) {
                    //     if (!Array.isArray(modelo[clave])) {
                    //       modelo[clave] = [modelo[clave]];
                    //     }
                    //     modelo[clave].push(valor);
                    //   } else {
                    //     modelo[clave] = valor;
                    //   }
                    // }else{
                      if (!modelo[clave]) {
                        modelo[clave] = [];
                      }
                      modelo[clave].push(valor.toString());
                    // }
                  }
                });

                nuevoFormData.append('ModeloJson', JSON.stringify(modelo));

                // Depuración opcional
                nuevoFormData.forEach((valor, clave) => {
                });
                
                await this.enviar2(nuevoFormData);
              } else {
                console.error("No se pudo convertir la imagen a blob.");
              }
            }, 'image/jpeg');
          }
        };

        img.src = e.target.result; // Cargar imagen desde base64
      };

      reader.readAsDataURL(this.imagenSeleccionada); // Leer imagen como base64
    } else {
      // 🔹 Si no hay imagen, también adaptamos al nuevo formato
      const nuevoFormData = new FormData();
      nuevoFormData.append('ESTADO', formData.get('ESTADO') || '');

      const modelo: any = {};
      formData.forEach((valor, clave) => {
        if (clave !== 'foto') {
          if (!modelo[clave]) {
            modelo[clave] = [];
          }
          modelo[clave].push(valor.toString());
          
        }
      });
      nuevoFormData.append('ModeloJson', JSON.stringify(modelo));

      await this.enviar2(nuevoFormData);
    }
  }

  async enviarColaborador(){
    const hoy = new Date();
    const fechaFormateada = hoy.toISOString().split('T')[0]; // Formato YYYY-MM-DD
    
    const valores = this.empleadoForm.getRawValue();
    const apps: any[] = valores.APLICACIONES ?? [];
    const aplicacionesSeleccionadas = apps.every(app => typeof app === 'object' && app !== null)
    ? apps
        .filter(app => Number(app.permisO_OTORGADO) === 1)
        .map(app => app.id)
    : apps;
    this.empleadoForm.patchValue({
      FECHA_ACTUALIZACION: fechaFormateada
    });
    const formData = new FormData();

    Object.keys(this.empleadoForm.value).forEach((key) => {
      if (
        this.empleadoForm.value[key] !== null &&
        this.empleadoForm.value[key] !== undefined &&
        key !== 'HIJOS_COLABORADOR_JSON' && 
        key !== 'ID_PROFESION' &&
        key !== 'ID_POSTGRADO' && 
        key !== 'APLICACIONES'
      ) {
        formData.append(key, this.empleadoForm.value[key]);
      }
    });

    // HIJOS_COLABORADOR_JSON
    const hijosJson = JSON.stringify(this.HIJOS_COLABORADOR_JSON.value);
    formData.append('HIJOS_COLABORADOR_JSON', hijosJson);

    // ID_PROFESION uno por uno
    
  
    const profesionesSeleccionadas: number[] = this.empleadoForm.get('ID_PROFESION')?.value || [];
    profesionesSeleccionadas.forEach((id: number) => {
      formData.append('ID_PROFESION', id.toString());
    });

    const postgradoSeleccionadas: number[] = this.empleadoForm.get('ID_POSTGRADO')?.value || [];
    postgradoSeleccionadas.forEach((id: number) => {
      formData.append('ID_POSTGRADO', id.toString());
    });

    aplicacionesSeleccionadas.forEach((id: number) => {
      formData.append('APLICACIONES', id.toString());
    });
    
    if (this.imagenSeleccionada) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');

          if (ctx) {
            ctx.drawImage(img, 0, 0);

            // Convertimos a Blob en formato JPEG
            canvas.toBlob(async (blob) => {
              if (blob) {
                const jpgFile = new File([blob], 'imagen.jpg', { type: 'image/jpeg' });

                // 🔹 Crear nuevo FormData en el formato requerido
                const nuevoFormData = new FormData();
                nuevoFormData.append('ESTADO', formData.get('ESTADO') || '');
                nuevoFormData.append('Foto', jpgFile);

                // Construir ModeloJson manteniendo arrays si hay claves repetidas
                const modelo: any = {};
                formData.forEach((valor, clave) => {
                  if (clave !== 'foto') {
                    if(clave!=='ID_POSTGRADO' && clave!=='ID_PROFESION' && clave!=='APLICACIONES'){
                      if (modelo[clave]) {
                        if (!Array.isArray(modelo[clave])) {
                          modelo[clave] = [modelo[clave]];
                        }
                        modelo[clave].push(valor);
                      } else {
                        modelo[clave] = valor;
                      }
                    }else{
                      if (!modelo[clave]) {
                        modelo[clave] = [];
                      }
                      modelo[clave].push(valor.toString());
                    }
                  }
                });

                nuevoFormData.append('ModeloJson', JSON.stringify(modelo));

                // Depuración opcional
                nuevoFormData.forEach((valor, clave) => {
                });
                
                await this.enviar(nuevoFormData);
              } else {
                console.error("No se pudo convertir la imagen a blob.");
              }
            }, 'image/jpeg');
          }
        };

        img.src = e.target.result; // Cargar imagen desde base64
      };

      reader.readAsDataURL(this.imagenSeleccionada); // Leer imagen como base64
      } else {
      // 🔹 Si no hay imagen, también adaptamos al nuevo formato
      const nuevoFormData = new FormData();
      nuevoFormData.append('ESTADO', formData.get('ESTADO') || '');

      const modelo: any = {};
      formData.forEach((valor, clave) => {
        if (clave !== 'foto') {
          if(clave!=='ID_POSTGRADO' && clave!=='ID_PROFESION' && clave!=='APLICACIONES'){
            if (modelo[clave]) {
              if (!Array.isArray(modelo[clave])) {
                modelo[clave] = [modelo[clave]];
              }
              modelo[clave].push(valor);
            } else {
              modelo[clave] = valor;
            }
          }else{
            if (!modelo[clave]) {
              modelo[clave] = [];
            }
            modelo[clave].push(valor.toString());
          }
        }
      });


      nuevoFormData.append('ModeloJson', JSON.stringify(modelo));

      await this.enviar(nuevoFormData);
    }
  }

  async enviar(formData:any){
    this.UserInteractionService.showLoading('Guardando...');
      this.service.putActualizarColaborador(formData).subscribe({
        next: async (resp) => {
          try {
            this.UserInteractionService.dismissLoading();
            let action2 :IAlertAction[] =[
              {
                text: 'Cancelar',
                handler: async () => {}
              }, 
              {
                text: 'Rechazar',
                handler: async (data) => {
                  await this.aprobar(data.observacion,'R');
                  this.UserInteractionService.presentToast('Usuario editado con exito, pero no aprobado',TypeThemeColor.SUCCESS);
                }
              }
            ]

            let action :IAlertAction[] =[
              {
                text: 'Rechazar',
                handler: async () => {
                  this.UserInteractionService.presentAlertActions(
                  '¡Se ha realizado un cambio en el formulario!',
                  action2)
                }
              },
              {
                text: 'Aprobar',
                handler: async (data) => {
                  await this.aprobar(data.observacion,'A');
                  this.UserInteractionService.presentToast('Usuario editado con exito',TypeThemeColor.SUCCESS);
                }
              }
            ]
            const estado = Number(this.empleadoForm.get("ESTADO")?.value);
            if(estado !== 8){
              this.UserInteractionService.presentAlertActions(
                '¡Se ha realizado un cambio en el formulario!',
                action,
                false,
                'Notificación',
                [
                  {
                    name: 'observacion',
                    type: 'textarea', 
                    placeholder: 'Escriba su observación'
                  }
                ]
              );
            }else{
              this.cerrarModal();
            }
            
          } catch (error) {
            console.error("Error al procesar respuesta:", error);
            this.UserInteractionService.dismissLoading();
          }
        },
        error: (err) => {
          console.error("Error al enviar formulario:", err.error.data.mensaje || err.error.data.error );
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }
      });
  }

  async enviar2(formData:any){
    this.UserInteractionService.showLoading('Guardando...');
      this.service.putActualizarColaboradorInterv(formData).subscribe({
        next: async (resp) => {
          try {
            this.UserInteractionService.dismissLoading();
            this.UserInteractionService.presentToast('Usuario editado con exito',TypeThemeColor.SUCCESS);
            // let action2 :IAlertAction[] =[
            //   {
            //     text: 'Cancelar',
            //     handler: async () => {}
            //   }, 
            //   {
            //     text: 'Rechazar',
            //     handler: async (data) => {
            //       await this.aprobar(data.observacion,'R');
            //       this.UserInteractionService.presentToast('Usuario editado con exito, pero no aprobado',TypeThemeColor.SUCCESS);
            //     }
            //   }
            // ]

            // let action :IAlertAction[] =[
            //   {
            //     text: 'Rechazar',
            //     handler: async () => {
            //       this.UserInteractionService.presentAlertActions(
            //       '¡Se ha realizado un cambio en el formulario!',
            //       action2)
            //     }
            //   },
            //   {
            //     text: 'Aprobar',
            //     handler: async (data) => {
            //       await this.aprobar(data.observacion,'A');
            //       this.UserInteractionService.presentToast('Usuario editado con exito',TypeThemeColor.SUCCESS);
            //     }
            //   }
            // ]
            // this.UserInteractionService.presentAlertActions(
            //   '¡Se ha realizado un cambio en el formulario!',
            //   action,
            //   false,
            //   'Notificación',
            //   [
            //     {
            //       name: 'observacion',
            //       type: 'textarea', 
            //       placeholder: 'Escriba su observación'
            //     }
            //   ]
            // );
          } catch (error) {
            console.error("Error al procesar respuesta:", error);
            this.UserInteractionService.dismissLoading();
            this.cerrarModal();
          }
        },
        error: (err) => {
          console.error("Error al enviar formulario:", err.error.data.mensaje || err.error.data.error );
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }
      });
  }

  async aprobar(observacion:string, tipo:string){
    const params = this.empleadoForm.get('IDENTIFICACION')?.value || '';
    const data ={
      identificacion: Number(params),
      observacion:observacion,
      tipo:tipo
    }
    this.service.postAprobarRechazarColaborador(data).subscribe({
        next: async (resp) => {
          try {
            this.UserInteractionService.dismissLoading();
            this.cerrarModal();
          } catch (error) {
            console.error("Error al procesar respuesta:", error);
            this.UserInteractionService.dismissLoading();
          }
        },
        error: (err) => {
          console.error("Error al enviar formulario:", err);
          this.UserInteractionService.dismissLoading();
          this.UserInteractionService.presentToast(err.error.data.mensaje || err.error.data.error  || "Error desconocido, por favor contactese con el area encargada");
        }
      });
  }

  
  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }
  
  // Carga la imagen seleccionada
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.imagenSeleccionada = file;
  
      const reader = new FileReader();
      reader.onload = () => {
        this.imagenPreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }
  
  // Borra la imagen seleccionada
  borrarImagen() {
    this.imagenSeleccionada = null;
    this.imagenPreview = null;
    this.fileInput.nativeElement.value = '';
  }
  cerrarModal() {
    this.modalCtrl.dismiss();
  }


}
