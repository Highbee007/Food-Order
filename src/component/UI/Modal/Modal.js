import { Fragment } from "react";
import classes from "./Modal.module.css";
import ReactDOM from "react-dom";


const Backdrop = (props) => {
  return <div className={classes.backdrop} onClick={props.onClick} />;
};


const Overlay = (props) => {
  return (
    <div className={classes.modal}>
      <div className={classes.content}>{props.children}</div>
    </div>
  );
};


const portalElement = document.getElementById("overlay");
const Modal = (props) => {
  return (
    <Fragment>
      {ReactDOM.createPortal(<Backdrop onClick={props.onClose} />, portalElement)}
      {ReactDOM.createPortal(
        <Overlay>{props.children}</Overlay>,
        portalElement
      )}
    </Fragment>
  );
};


export default Modal;