interface Props {
    title: string,
    subtitle: string
}


export const CustomTitle = ({ title, subtitle }: Props) => {
    return (
        <div>
            <h1 className="font-montserrat text-3xl font-bold text-foreground">{title}</h1>
            <p className="text-muted-foreground mt-1">
                {subtitle}
            </p>
        </div>
    )
}
