import { expect } from '@playwright/test';
export  class SolicitudesNuevaspc {

    constructor(page){
        this.page= page;
        this.solicitudesNuevasmessagespc = page.locator('#gw-pageTitle:has-text("Solicitudes nuevas")');
        this.buscarAgenteButtonpc = page.locator('#NewSubmission-NewSubmissionScreen-SelectAccountAndProducerDV-ProducerSelectionInputSet-Producer-SelectOrganization');
        this.organizacionesMessagespc = page.locator('#gw-pageTitle:has-text("Organizaciones")');
        this.nroAgenteBox =  page.locator('input[name="OrganizationSearchPopup-OrganizationSearchPopupScreen-OrganizationSearchDV-ProducerCode"]');
        this.nombreAgente  = page.getByText('ALEMANDI, HECTOR CARLOS');
        this.seleccionarAgenteButton = page.locator('#OrganizationSearchPopup-OrganizationSearchPopupScreen-OrganizationSearchResultsLV-0-_Select');
        this.seleccionarAutos = page.locator('tr.gw-standard-row').filter({ hasText: 'Automotores' }).getByRole('button', { name: 'Elegir' });
        
        this.tituloTipoPoliza = this.page.getByRole('heading', { name: 'Tipo de póliza' });
        this.desplegableTipoPolizaAU = this.page.locator('#SubmissionWizard-SubmissionWizard_CA7PolicyType_ExtScreen-CA7PolicyTypeInputSet-PolicyType');
        this.opcionAutomotores = this.page.locator('option').filter({ hasText: 'Automotores' });
        this.botonSiguiente = this.page.locator('[aria-label="Siguiente"]');
        
        //pagina solicitud
        this.solicitudesInfmessagespc = page.locator('#gw-pageTitle:has-text("Información de Solicitud de Póliza")');
        
        //pagina vehiculos
        this.botonAgregarVehiculo = this.page.locator('[aria-label="Agregar Vehículo"]');
        this.opcionAutosPersonales = this.page.locator('[id$="PrivatePassengerAddMenuItem"]');
        this.desplegableAñoVehiculo = this.page.locator('select[name$="-Year"]');
        this.desplegableMarcaVehiculo = this.page.locator('select[name$="-Make"]');
        this.campoBusquedaModelo = this.page.locator('input[name$="-searchStringInput1"]');
        this.desplegablePlanCobertura = this.page.locator('select[name$="-coveragePlans"]');
        this.campoValorDeclarado = this.page.locator('input[name$="-StatedValue"]');
        this.campoValorSugerido = this.page.locator('#SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-CA7VehicleListScreen-CA7VehiclePanelSet-CA7VehicleLDP-CA7VehicleCV-CA7BasicVehicleInfo_Ext_DV-Cost .gw-value-readonly-wrapper');
        this.campoPatente = this.page.locator('input[name$="-patente"]');
        this.campoMotor = this.page.locator('input[name$="-motorNumber"]');
        this.campoChasis = this.page.locator('input[name$="-chasisNumber"]');
        this.botonCotizacion = this.page.getByRole('button', { name: 'Cotización', exact: true });

        //cotizacion page
        this.cotizacionmessagespc = page.locator('#gw-pageTitle:has-text("Cotización")');
        this.opcionesContratacionButton = this.page.getByText('Opciones de contratación', { exact: true });
        this.botonEmitirPoliza = page.getByRole('menuitem', { name: 'Emitir la póliza', exact: true });

        //solicitud contrada
        this.solicitudContratadanmessagespc = page.locator('#gw-pageTitle:has-text("Solicitud Contratada")');
  


    }

    async seleccionarAgente(nroAgente){
        await this.buscarAgenteButtonpc.click();
        await this.nroAgenteBox.waitFor({ state: 'visible', timeout: 10000 });
        await this.nroAgenteBox.fill(nroAgente);
        await this.page.getByRole('button', { name: 'Buscar' }).click();
        await this.seleccionarAgenteButton.click();


    }

    async seleccionarAutomotor() {
       await this.seleccionarAutos.click();
  }

  async seleccionarTipoAutomotor(tipoautomotor) {
  await this.desplegableTipoPolizaAU.click();
  await this.page.locator('select').selectOption({ label: tipoautomotor });

  }

  async agegarTipoVehiculo(){
    await this.botonAgregarVehiculo.click();
    await this.page.getByRole('button', { name: 'Autos Personales', exact: true }).click();

  }

  async seleccionarAnio(año) {
   await this.desplegableAñoVehiculo.selectOption({ label: año.toString() });
}

async seleccionarMarcar (marca){
  const opcionesInternas = this.desplegableMarcaVehiculo.locator('option');
  await expect(opcionesInternas).not.toHaveCount(0, { timeout: 5000 });
  await this.desplegableMarcaVehiculo.selectOption({ label: marca });
 
}

  async seleccionarModelo(modeloIniciales) {
   
    await this.campoBusquedaModelo.fill(modeloIniciales);
    const modeloOption = this.page.locator('#autocomplete-option-3');
    await modeloOption.waitFor({ state: 'visible', timeout: 5000 });
    await modeloOption.click();
    await this.page.locator ('#SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-CA7VehicleListScreen-CA7VehiclePanelSet-CA7VehicleLDP-CA7VehicleCV-8').click();
  }

  async seleccionarPlanCobertura(nombrePlan) {
    await this.desplegablePlanCobertura.waitFor({ state: 'visible', timeout: 5000 });
    await expect(this.desplegablePlanCobertura).toBeEnabled();
    await this.desplegablePlanCobertura.selectOption({ label: nombrePlan });
    await this.page.locator ('#SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-CA7VehicleListScreen-CA7VehiclePanelSet-CA7VehicleLDP-CA7VehicleCV-8').click();
    
  }

 async gestionarValorDeclarado() {
  
  const valorActualRaw = await this.campoValorDeclarado.inputValue();
  const valorActualNumerico = parseFloat(valorActualRaw.replace(/[^0-9.]/g, '')) || 0;

  if (valorActualNumerico === 0) {
    
    const textoSugerido = await this.campoValorSugerido.innerText() || '';
    const soloNumeros = textoSugerido.replace(/[^0-9]/g, '');
    const numeroLimpio = soloNumeros.slice(0, -2);
    await this.campoValorDeclarado.fill(numeroLimpio);
  }
}

  async ingresarPatenteAleatoria() {
    // 1. Generamos 3 letras aleatorias
    const letrasDisponibles = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let letrasAleatorias = '';
    for (let i = 0; i < 3; i++) {
      const posicionAzar = Math.floor(Math.random() * letrasDisponibles.length);
      letrasAleatorias += letrasDisponibles.charAt(posicionAzar);
    }

    // 2. Generamos un número aleatorio de 3 dígitos (entre 100 y 999)
    const numerosAleatorios = Math.floor(100 + Math.random() * 900);
    
    const patenteFinal = letrasAleatorias + numerosAleatorios;
   
    await this.campoPatente.fill(patenteFinal);
  }

   async ingresarMotorAleatorio() {
     // El primer dígito no puede ser 0 (elegimos del 1 al 9)
  let numero = (Math.floor(Math.random() * 9) + 1).toString();

  // El bucle corre 9 veces para completar los 10 dígitos
  for (let i = 0; i < 9; i++) {
    const digitoAleatorio = Math.floor(Math.random() * 10); // Del 0 al 9
    numero += digitoAleatorio; // Se concatena al string
  }
    // 3. Escribimos los 10 números generados en el casillero del motor
    await this.campoMotor.fill(numero);
  }


async ingresarChasisAleatorio() {
    // 1. Variable vacía para armar el número final
    let chasisAleatorio = '';
    // 2. Un bucle de 12 vueltas para generar los 12 dígitos individuales
    for (let i = 0; i < 12; i++) {
      // Genera un dígito al azar entre 0 y 9
      const digitoAzar = Math.floor(Math.random() * 10);
      chasisAleatorio += digitoAzar;
    }
    // 3. Escribimos los 12 números generados en el casillero
    await this.campoChasis.fill(chasisAleatorio);
  }

  async emitirPolizaConfirmando() {
    // 1. Escuchador: Le decimos a Playwright que, si aparece un diálogo, le dé a "Aceptar"
    this.page.once('dialog', async dialog => {
      await dialog.accept(); 
    });
    await this.opcionesContratacionButton.click();
    await this.botonEmitirPoliza.click();
  }
async obtenerNumPoliza() {
  const localizadorNumPoliza = this.page.locator('#JobComplete-JobWizardInfoBar-PolicyNumber .gw-infoValue');
  const numPoliza = await localizadorNumPoliza.textContent();
  const numeroLimpio = numPoliza ? numPoliza.trim() : '';
  console.log('numero de poliza:', numeroLimpio);

  return numeroLimpio; 

}

    async emitirAutomotor(productoAutomotor, anioVehiculo, marcaVehiculo, modeloVehiculo, PlanCobertura) {
        await this.seleccionarTipoAutomotor(productoAutomotor);
        await this.botonSiguiente.click();
        await this.botonSiguiente.click();
        await this.botonSiguiente.click();
        await this.agegarTipoVehiculo();
        await this.seleccionarAnio(anioVehiculo);
        await this.seleccionarMarcar(marcaVehiculo);
        await this.seleccionarModelo(modeloVehiculo);
        await this.seleccionarPlanCobertura(PlanCobertura); 
        await this.ingresarPatenteAleatoria();
        await this.ingresarMotorAleatorio();
        await this.ingresarChasisAleatorio();
        await this.gestionarValorDeclarado();
        await this.botonSiguiente.click();
    }



}