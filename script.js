document.getElementById("btn-wsp").onclick = function () {
    const numero = "50254107168";
    const mensaje = encodeURIComponent("Hola, estoy interesad@ en la oportunidad de las máquinas chicleras.");
    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
};
