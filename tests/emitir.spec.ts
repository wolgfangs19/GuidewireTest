import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/BC/BC.LoginPage';
import { CuentaPagepc } from '../pages/PC/PC.cuenta';
import { EscritorioPagePC } from '../pages/PC/PC.Escritorio';
import { SolicitudesNuevaspc } from '../pages/PC/PC.solicitudesNuevas';

test('Emitir poliza', async ({ page }) => {

    test.setTimeout(800000); 

    const CANTIDAD_POLIZAS = 1; 
    const polizasGeneradas = [];
    await page.goto('https://pc-l2dryrun-lasdapre.lasegunda.epsilon3-andromeda.guidewire.net/');
    //await page.goto('https://pc-qa-lasdadev.lasegunda.beta3-andromeda.guidewire.net/');

       
    const login = new LoginPage(page);
    const escritorioPage = new EscritorioPagePC(page);
    const cuentaPage = new CuentaPagepc(page);
    const solicitudesNuevas = new SolicitudesNuevaspc(page);

    const nroCuenta ='66985';
    const nroAgente ='9630';

    const productoAutomotor ='Automotores';
    const anioVehiculo ='2020';
    const marcaFiat ='FIAT';
    const marcaPeugeot ='PEUGEOT'
    const modeloPeugeot ='208'
    const modeloFiat ='UNO';    
    const PlanCobertura ='Plan 25';
    
    
    await login.hacerLogin('su','gw');

    for (let i = 1; i <= CANTIDAD_POLIZAS; i++) {
    

    await escritorioPage.buscarCuentaPC(nroCuenta);   
    await cuentaPage.nuevaSolicitudButton.click();
    await solicitudesNuevas.seleccionarAgente(nroAgente);
    await solicitudesNuevas.seleccionarAutomotor();
    await solicitudesNuevas.emitirAutomotor(productoAutomotor,anioVehiculo,marcaPeugeot,modeloPeugeot,PlanCobertura);
    await solicitudesNuevas.botonCotizacion.click();
    await solicitudesNuevas.emitirPolizaConfirmando();
    
    const nuevaPoliza = await solicitudesNuevas.obtenerNumPoliza();

      if (nuevaPoliza) {
            polizasGeneradas.push(nuevaPoliza);
        }
        await page.waitForTimeout(3000);
        await page.getByRole('menuitem', { name: 'Escritorio', exact: true }).click();
         await page.waitForTimeout(5000); 
    }

    // ---- REPORTE IMPRESO COMPACTO AL FINALIZAR TODO ----
    console.log('\n--- PÓLIZAS EMITIDAS ---');
    polizasGeneradas.forEach((poliza) => {
        console.log(poliza); 
    });

});