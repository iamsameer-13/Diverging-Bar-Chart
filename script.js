anychart.onDocumentReady(function() {
    var chart = anychart.bar();
    var winlossData = [
        [65, 17, "2015-16"],
        [61, 21, "2014-15"],
        [55, 27, "2013-14"],
        [37, 45, "2012-13"],
        [25, 41, "2011-12"],
        [25, 57, "2010-11"],
        [25, 57, "2009-10"],
        [17, 65, "2008-09"],
        [25, 57, "2007-08"],
        [40, 42, "2006-07"],
        [37, 45, "2005-06"],
        [48, 34, "2004-05"],
        [26, 56, "2003-04"],
        [32, 50, "2002-03"],
        [24, 58, "2001-02"],
        [26, 56, "2000-01"],
        [15, 67, "1999-00"],
        [19, 31, "1998-99"],
        [21, 61, "1997-98"],
        [26, 56, "1996-97"]
  ];

  function createSeries(columnNumber, name) {
    var data = [];
    for (var i=0;i<winlossData.length;i++) {
        var value = winlossData[i][columnNumber];
        if (name === "Wins") {
        data.push({
          x: winlossData[i][2],
          low: 0,
          high: value,
          value: value
        });
      } else {
        data.push({
          x: winlossData[i][2],
          low: 0,
          high: -value,
          value: value
        });
      }
    }
    chart.rangeBar(data).name(name).selectionMode("none");
  }

  createSeries(0, "Losses");
  createSeries(1, "Wins");

  chart.title()
  .enabled(true)
  .text("LA Lakers Win–Loss Record (1996–2016)")
  .fontColor("#FDB827")
  .fontSize(18)
  .padding(10);

  chart.legend(true);

  chart.palette(["#FDB827", "#542583"]);

  chart.tooltip()
    .enabled(true)
    .format(function () {
      return this.seriesName + ": " + this.getData("value");
    });

  chart.animation(true);
  chart.animation().duration(800);

  chart.container("container");
  
  chart.background().fill("transparent");

  chart.draw();
  
});