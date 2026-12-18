import { Page, Bar, Button, Label, FlexBox, FlexBoxDirection, MessageStrip } from "@ui5/webcomponents-react";
import { ProductId } from "../model/ProductInfo";
import { ProductList } from "./ProductList";
import { ProductDetails } from "./ProductDetails";
import { PrefsEditor } from "./PrefsEditor";
// import { DesktopEanReader } from "./DesktopEanReader";
// import { MobileEanReader } from "./MobileEanReader";
import { NativeEanReader } from "./NativeEanReader";
import "@ui5/webcomponents-icons/dist/home.js";
import "@ui5/webcomponents-icons/dist/settings.js";
import { useState } from "react";
import "@ui5/webcomponents-icons/dist/bar-code.js";

enum CurrentScreen {
    ProductList = 'ProductList',
    ProductDetails = 'ProductDetails',
    Prefs = 'Prefs',
    BarcodeScanner = 'BarcodeScanner'
};

export type HomeProps = {
};

// ex de produit avec rappel : 3560071492809
// ex de produit sans rappel : 7622210449283

// const DEBUG = true;

function getCurrentScreen(screen: CurrentScreen, ean: ProductId,
    setEan: (ean: ProductId) => void,
    onError: (error: string) => void
) {
    switch(screen) {
        case CurrentScreen.ProductList: return <ProductList showProductDetails={setEan}/>;
        case CurrentScreen.ProductDetails: return <ProductDetails ean={ean}/>;
        case CurrentScreen.Prefs: return <PrefsEditor/>;
        case CurrentScreen.BarcodeScanner: return <NativeEanReader onScan={setEan} onError={onError}/>;
    }
}

/* function getEanReader(eanRead: (ean: ProductId) => void) {
    return DEBUG
        ? <DesktopEanReader eanRead={eanRead}/>
        : <MobileEanReader eanRead={eanRead}/>
} */

export function Home(_props: HomeProps) {
    const DEFAULT_APP_TITLE = "Happy";
    const [currentEan, setCurrentEan] = useState<ProductId>('0000');
    const [title, setTitle] = useState(DEFAULT_APP_TITLE);
    const [currentScreen, setCurrentScreen] = useState<CurrentScreen>(CurrentScreen.ProductList);
    const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);

    const openProductDetails = (ean: ProductId) => {
        setCurrentEan(ean);
        setTitle("Détails produit");
        setCurrentScreen(CurrentScreen.ProductDetails);
    };
    const goHome = (error?: string) => {
        setErrorMessage(error);
        setTitle(DEFAULT_APP_TITLE);
        setCurrentScreen(CurrentScreen.ProductList);
    };
    const openSettings = () => {
        setTitle("Préférences");
        setCurrentScreen(CurrentScreen.Prefs);
    };
    const openBarcodeScanner = () => {
        setTitle("Scan de code-barres");
        setCurrentScreen(CurrentScreen.BarcodeScanner);
    };
    const displayedScreen = getCurrentScreen(currentScreen, currentEan, openProductDetails, goHome);
    const header = <Bar design="Header"
        endContent={<Button accessibleName="Settings" icon="settings" title="Go to Settings" onClick={openSettings}/>}
        startContent={<Button accessibleName="Home" icon="home" title="Go Home" onClick={() => goHome()}/>}>
            <Label>{title}</Label>
    </Bar>;

    // const eanReader = getEanReader(openProductDetails);
    const eanReader = <Button accessibleName="Scanner" icon="bar-code" title="Scanner" onClick={openBarcodeScanner}/>;
    const footer = <div>
        <Bar design="FloatingFooter" endContent={eanReader}/>
    </div>;

    return <Page
        backgroundDesign="Solid"
        footer={footer}
        header={header}
        style={{ height: '100dvh' }}
    >
        <FlexBox direction={FlexBoxDirection.Column} style={{width: '100%' }}>
            { errorMessage
                ? <MessageStrip design="Critical" hideCloseButton={true}>{errorMessage}</MessageStrip>
                : <></>
            }
            {displayedScreen}
        </FlexBox>
    </Page>
}
