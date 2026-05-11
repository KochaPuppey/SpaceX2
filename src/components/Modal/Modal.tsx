import {createPortal} from 'react-dom'
import type {CardType} from '../Card/CardBase.tsx'
import styles from './Modal.module.css'
import type { ReactNode } from 'react'

type ModalProps = {
children?: ReactNode;
info: infoType | null;
show: boolean;
onClose: () => void;
}

type infoType = {
  details?: string;
}&CardType

export default function  Modal ({show, info, onClose}: ModalProps) {
return ( show &&
  createPortal ( 
    <div className={styles.backdrop}>
  <div className={styles.modal}>
    <button className={styles.buttonClose} onClick={onClose}> X </button>
    <img src={info?.links?.mission_patch_small} width='250px' height='250px' className={styles.img}/>
    <b> Mission name: </b> <p> {info?.mission_name}</p>
    <b> Rocket_name: </b> <p> {info?.rocket?.rocket_name} </p>
    <b> Details: </b> <p> {info?.details}  </p>
    </div> 
    </div>, 
    document.body
  )   
)
  }
