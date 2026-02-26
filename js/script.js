const filter = document.getElementById('filter');
if(filter){
filter.addEventListener('change', function(){
    const value = this.value;
    const tours = document.querySelectorAll('.tour');

    tours.forEach(tour => {
        if(value === "all"){
            tour.style.display = "block";
        } else {
            tour.style.display = tour.classList.contains(value) ? "block" : "none";
        }
    });
});
}