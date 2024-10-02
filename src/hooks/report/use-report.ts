import { api } from "@/libs/trpc/react"

export const useDbReport = () => {
    const getReport =  () => {
        const response = api.report.getReport.useQuery()

        return response;
    }

    const createReportMutation = () => {
        const {mutate: createReport, ...rest} = api.report.create.useMutation()

        return { createReport, ...rest }
    }

    const updateReportMutation = () => {
        const {mutate: updateReport, ...rest} = api.report.update.useMutation()

        return { updateReport, ...rest }
    }

    const deleteReportMutation = () => {
        const {mutate: deleteReport, ...rest} = api.report.delete.useMutation()

        return { deleteReport, ...rest }
    }

    return { getReport, createReportMutation, updateReportMutation, deleteReportMutation }
}