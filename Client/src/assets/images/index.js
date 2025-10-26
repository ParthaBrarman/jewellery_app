import banner1 from './banner1.png';
import PaymentImg from './payment.png';
import contactImg from './contact_img.png';

export{
    banner1,
    PaymentImg,
    contactImg,
}


window.addEventListener("load", () => {
    const ROOT = document.getElementById('root');
    const Cursor = document.getElementById("cursor");

    if (ROOT && Cursor) {
        ROOT.addEventListener("mousemove", (e) => {
            Cursor.style.left = `${e.pageX}px`;
            Cursor.style.top = `${e.pageY}px`;
        });
    };
});
