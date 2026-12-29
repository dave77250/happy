import { Form, FormItem, Label, Link } from "@ui5/webcomponents-react";
import { RecallInfo } from "../model/RecallInfo";

export type RecallInfoDetailsProps = {
    recallInfo: RecallInfo| undefined
};

export function RecallInfoDetails(props: RecallInfoDetailsProps) {
    return props.recallInfo && props.recallInfo.isRecalled
        ? <Form>
            <FormItem labelContent={<Label>Date du rappel</Label>}>
                <Label>{props.recallInfo.recallDate.toLocaleDateString()}</Label>
            </FormItem>
            <FormItem labelContent={<Label>Raison</Label>}>
                <Label>{props.recallInfo.reason}</Label>
            </FormItem>
            <FormItem labelContent={<Label>Risque</Label>}>
                <Label>{props.recallInfo.risk}</Label>
            </FormItem>
            {
                props.recallInfo.riskDetails?.length > 0
                ? <FormItem labelContent={<Label>Risque (détails)</Label>}>
                    <Label>{props.recallInfo.riskDetails}</Label>
                </FormItem>
                : <></>
            }
            <FormItem labelContent={<Label>Fiche</Label>}>
                <Link href={props.recallInfo.recallDetailsUrl}>Lien</Link>
            </FormItem>
        </Form>
        : <></>;
}
