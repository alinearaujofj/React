import React from 'react';

interface ExampleComponentProps {
    message: string;
}

const ExampleComponent: React.FC<ExampleComponentProps> = ({ message }) => {
    return (
        <div>
            <h1>{message}</h1>
        </div>
    );
};

export default ExampleComponent;