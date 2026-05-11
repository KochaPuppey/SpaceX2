import {useEffect, useReducer} from "react";
import CardBase from '../Card/CardBase.tsx';
import type { CardType } from '../Card/CardBase.tsx';
import styles from './ListCard.module.css';
import { v4 as uuidv4 } from "uuid";

type State = {
    loading: boolean;
    cards: CardType[];
}

type Action = {
    type: 'get_data';
    cards:  CardType[];
}
function reducer(state:State,action : Action): State {
    switch (action.type) {
        case 'get_data' : 
            return {
                loading: true,
                cards: action.cards,
            }
            default: return state;
    }
  }

export default function ListCard () {
    const status = {
        loading: false,
        cards: []
    }
    const [state, dispatch] = useReducer(reducer, status)
    useEffect(()=>  {
        const controller = new AbortController();
        const fetchFunc = async () => {
            try {
                await fetch('https://api.spacexdata.com/v3/launches?launch_year=2020', {
                    signal: controller.signal
                })
                    .then(response => response.json())
                    .then(data => data.map((data: CardType[]) => ({...data,id: uuidv4()})))
                    .then(data =>
                        dispatch ({
                            type: 'get_data',
                            cards: data,
                        })
                    )
            } catch (err) {
                if (err instanceof Error) {
                    if (err.name === 'AbortError') return
                    alert('Ошибка:' + err.name)
                } else {
                    alert('Неизвестная ошибка при запросе')
                }
            }
        }
        fetchFunc();
        return () => controller.abort()
    },[])
    return (
        (state.loading ? 
            <div className={styles.container}>
            <CardBase list={state.cards}/>
        </div>
        :
            <h3>Загрузка</h3>
    )
    )
}