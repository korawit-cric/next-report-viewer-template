import { api } from "@/libs/trpc/react"

export const useLocationTracker = () => {
    const trackLocationByIpMutation =  () => {
        const response = api.locationTracker.trackLocationByIp.useQuery()

        return response;
    }

    const getAllLocationReports =  () => {
        const response = api.locationTracker.getAllLocationReports.useQuery()

        return response;
    }

    const storeLocationMutation = () => {
        const {mutate: storeLocation, mutateAsync: storeLocationAsync, ...rest} = api.locationTracker.storeLocation.useMutation()

        return { storeLocation, storeLocationAsync, ...rest }
    }

    return { trackLocationByIp: trackLocationByIpMutation, getAllLocationReports, storeLocationMutation }
}