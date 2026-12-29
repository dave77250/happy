import { RecallInfo } from "../model/RecallInfo";
import { MessageStrip } from "@ui5/webcomponents-react";

export type RecallMessageStripProps = {
    recallInfo: RecallInfo | undefined
}

const MILLISECONDS_IN_MONTH = 30 * 24 * 60 *60 * 1000;
const AGE_LIMIT = 3;

export function RecallInfoMessageStrip(props: RecallMessageStripProps) {
    if (props.recallInfo !== undefined) {
        if (props.recallInfo.isRecalled) {
            const recallTime = props.recallInfo.recallDate.getMilliseconds();
            const now = Date.now();
            const recallAgeInMonths = (now - recallTime) / MILLISECONDS_IN_MONTH;
            return recallAgeInMonths >= AGE_LIMIT
                ? <MessageStrip design="Critical" hideCloseButton={true}>Ce produit fait l'objet d'un rappel</MessageStrip>
                : <MessageStrip design="Information" hideCloseButton={true}>Ce produit a fait l'objet d'un rappel</MessageStrip>;
        } else {
            return <MessageStrip design="Positive" hideCloseButton={true}>Ce produit ne fait pas l'objet d'un rappel</MessageStrip>;
        }
    } else {
        return <MessageStrip design="Information" hideCloseButton={true}>Chargement des informations de rappel en cours</MessageStrip>;
    }
}