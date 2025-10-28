import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { TriageSymptomsAndPrepareReportOutput } from "@/ai/flows/triage-symptoms-and-prepare-report"
import { ClipboardCheck, HelpCircle, List, Stethoscope } from "lucide-react"

interface ReportViewProps {
    report: TriageSymptomsAndPrepareReportOutput
}

export function ReportView({ report }: ReportViewProps) {
    return (
        <div className="mt-4 border-t border-secondary-foreground/20 pt-4">
             <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                Doctor-Ready Report
            </h4>
            <Accordion type="multiple" className="w-full" defaultValue={['item-1', 'item-2']}>
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <List className="h-4 w-4" />
                            Symptom Summary
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="whitespace-pre-wrap text-xs bg-background/10 p-3 rounded-md">
                        {report.symptomSummary}
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <HelpCircle className="h-4 w-4" />
                            Key Questions for Your Doctor
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-xs">
                       <ul className="space-y-2 list-disc pl-4">
                         {report.keyQuestions.map((q, i) => <li key={i}>{q}</li>)}
                       </ul>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger className="text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <ClipboardCheck className="h-4 w-4" />
                            What to Bring
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-xs">
                        <ul className="space-y-2 list-disc pl-4">
                            {report.whatToBring.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-4">
                    <AccordionTrigger className="text-sm font-medium">
                        <div className="flex items-center gap-2">
                           <Stethoscope className="h-4 w-4" />
                           Full Report
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="whitespace-pre-wrap text-xs bg-background/10 p-3 rounded-md">
                        {report.doctorReadyReport}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}
