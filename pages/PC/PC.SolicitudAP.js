import { expect } from '@playwright/test';
export  class SolicitudesNuevaspcAP {

    constructor(page){
        this.page= page;
        this.solicitudesNuevasmessagespc = page.locator('#gw-pageTitle:has-text("Solicitudes nuevas")');
        this.seleccionarAP = page.locator('tr.gw-standard-row').filter({ hasText: 'Accidentes Personales' }).getByRole('button', { name: 'Elegir' });
        this.seleccionarTipoAP =page.locator('select[name="SubmissionWizard-OfferingScreen-LineDetailsDV-LineDetailsDV-AAHTpoPol"]');
        this.seleccionarTipoSeguroAP = page.locator('select[name="SubmissionWizard-OfferingScreen-LineDetailsDV-LineDetailsDV-AAHTpoSeg"]');
        this.seleccionarTipoPlanAP = page.locator('select[name="SubmissionWizard-OfferingScreen-LineDetailsDV-LineDetailsDV-AAHTpoPlan"]');
        this.seleccionarTipoListadoAP = page.locator('select[name="SubmissionWizard-OfferingScreen-LineDetailsDV-LineDetailsDV-AAHCoverableType"]');
        this.agergarButton = page.getByRole('button', { name: 'Agregar', exact: true });
        this.cantAsegurados = page.locator('input[name="SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-AandHGroupExtScreen-AandHGroupPanelSet-GroupInfoCV-CoverableListDetailPanel-CoverableDetailsCV-AandHGroupDetailsDV-InsuredCountInput"]');
        this.aleatorioClick = page.locator('#SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-AandHGroupExtScreen-5');
        this.buscarOcupacionButton = page.locator('#SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-AandHGroupExtScreen-AandHGroupPanelSet-GroupInfoCV-CoverableListDetailPanel-CoverableDetailsCV-AandHGroupDetailsDV-Occupation-SelectOccupation');
        this.administradorButton = page.locator('#AAHOccupationSearchPopup-AAHOccupationSearchScreen-OccupationSearchResultsLV-1-_Select');
        this.personasButton = page.locator('#SubmissionWizard-LOBWizardStepGroup-LineWizardStepSet-AandHGroupExtScreen-AandHGroupPanelSet-GroupInfoCV-CoverableListDetailPanel-CoverableDetailsCV-NominatedInsuredsCardTab');
        this.botonAgregarAsegurado = page.locator('div[data-gw-shortcut*="NominatedInsuredLV_tb-Add"]');
    }



        async seleccionarAP (){
        await this.seleccionarAP.click();

    }

        async seleccionarTiposApGrupo (){
         const botonSiguienteAP = new this.SolicitudesNuevaspc(this.page); 
         await this.seleccionarTipoAP.selectOption('colectivo');
         await this.seleccionarTipoSeguroAP.selectOption('enOcasionTrabajo');
         await this.seleccionarTipoPlanAP.selectOption('estandar');
         await this.seleccionarTipoListadoAP.selectOption('Grupos');
         await botonSiguienteAP.botonSiguiente.click();

    }

        async seleccionarTiposApIndividual (){
         const botonSiguienteAP = new this.SolicitudesNuevaspc(this.page); 
         await this.seleccionarTipoAP.selectOption('individual');
         await this.seleccionarTipoSeguroAP.selectOption('enOcasionTrabajo');
         await this.seleccionarTipoPlanAP.selectOption('estandar');
         await botonSiguienteAP.botonSiguiente.click();

    }

        async buscarOcupacion(){
           await this.buscarOcupacionButton.click();
           await this.administradorButton.click();

        }


        async agregarNomina (){
       await this.agergarButton.click();
       await this.buscarOcupacion();
       await this.cantAsegurados.fill('1');
       await this.aleatorioClick.click();
    }

        async agregarPersona(nrodocumento){
            await this.personasButton.click();
            await this.botonAgregarAsegurado.click();
        }



        }