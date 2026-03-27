import type { JSX } from "react"

export type ServiceType = {
    id: number,
    slug: string,
    icon: JSX.Element,
    title: string,
    required: string,
    description: string
}