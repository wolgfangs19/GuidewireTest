import { test, expect, type Page} from '@playwright/test';
import { LoginPage } from '../pages/BC/BC.LoginPage';
import { PagosPage } from '../pages/BC/BC.PagosPage';
import { EscritorioPage } from '../pages/BC/BC.EscritorioPage';
import { CuentaPage } from '../pages/BC/BC.CuentaPage';



test ('pago parcial', async ({page}) => {
    test.setTimeout(800000); 
    await page.goto('https://bc-l2dryrun-lasdapre.lasegunda.epsilon3-andromeda.guidewire.net/BillingCenter.do');
    //await page.goto('https://bc-qa-lasdadev.lasegunda.beta3-andromeda.guidewire.net/BillingCenter.do');

    const nrosPolizas =['30-60612208'];
    
//'4-69619872',
    const cuenta = new CuentaPage(page);
    const pago = new PagosPage(page);
    const login = new LoginPage(page);
    const escritorio = new EscritorioPage(page);
    
    await login.hacerLogin('su','gw');


    for (const nroPoliza of nrosPolizas) {
        await page.getByRole('menuitem', { name: 'Escritorio', exact: true }).click();
        await escritorio.buscarPoliza(nroPoliza);
        await cuenta.cuentaButton.click();
        await cuenta.nuevoPago();
        const polizaPagar =  nroPoliza + '-1';
        
        await pago.PagoParcial(polizaPagar);
        //await pago.PagoCuota(polizaPagar);    
        //await pago.PagoCuotaMasParcial(polizaPagar);
        //await pago.PagoTotalPoliza(polizaPagar);
        //await pago.PagoExceso(polizaPagar);
        await page.getByRole('menuitem', { name: 'Escritorio', exact: true }).click();
                    
        }


});