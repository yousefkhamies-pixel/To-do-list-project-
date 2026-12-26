function Statcard({ icon, title, number, backgroundColor, iconcolor }) {
  return (
    <div className="stat-card">
      
      <div
        className="stat-icon"
        style={{
          backgroundColor: backgroundColor,
          color: iconcolor
        }}
      >
        {icon}
      </div>

      <div className="stat-title">
        {title} Tasks
      </div>

      <div className="stat-number">
        {number}
      </div>

    </div>
  );
}

export default Statcard;

//3mlna function li t7ot l icon w title w number w background color w icon color(parameters) 
      //f tb3n el function de h return el total task w el completed w el pending w el high priority w kol wa7da f card
      // bs hay return fee statsection  tmm 