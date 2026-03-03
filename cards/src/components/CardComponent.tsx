import type { ReactNode, ReactElement } from 'react';

type CardProps = {
    children?: ReactNode
}

type CardImageProps = {
    src: string,
    alt?: string
}

type CardComponentProps = {
    (props: CardProps): ReactElement;
    Image: (props: CardImageProps) => ReactElement;
    Title: (props: CardProps) => ReactElement;
    Body: (props: CardProps) => ReactElement;
    Text: (props: CardProps) => ReactElement;
}
const CardComponent: CardComponentProps = ({ children }) => {
    return (
        <div className='card' style={{ width: '18rem' }}>
            { children }
        </div>
    )
}

CardComponent.Image = ({ src, alt = '' }: CardImageProps) => (
    <img src={src} className='card-img-top' alt={alt} />
)

CardComponent.Title = ({ children }: CardProps) => (
    <h5 className='card-title'>{ children }</h5>
)

CardComponent.Body = ({ children }: CardProps) => (
    <div className='card-body'>{ children }</div>
)

CardComponent.Text = ({ children }: CardProps) => (
    <p className='card-text'>{ children }</p>
)

export default CardComponent;