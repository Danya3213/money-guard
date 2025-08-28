import cl from "./Circles.module.scss";
import {Container} from "../../../../Components/Container/Container.jsx";
import {useEffect, useState} from "react";

export const Circles = () => {

    const [ circleCount, setCircleCount ] = useState(5);
    const [ circles, setCircles ] = useState([]);

    useEffect(() => {
        setCircles(Array.from({length: circleCount}).map((_, k) => (
            <div className={cl.circle} key={k}/>
        )));
    }, [])

    return (
        <Container className={cl.circleContainer}>
            {circles.map((i) => (i))}
        </Container>
    );
};