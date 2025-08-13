$(document).ready(function () {
  $.getJSON('data.json')
    .done(function (data) {
      const tbody = $('#top-spots-table-body');
      tbody.empty(); // Clear existing rows if any

      data.forEach(function (spot) {
        const name = spot.name;
        const description = spot.description;
        const location = spot.location;
        const mapLink = `https://www.google.com/maps?q=${location[0]},${location[1]}`;

        const row = `
          <tr>
            <td>${name}</td>
            <td>${description}</td>
            <td><a href="${mapLink}" target="_blank">Map</a></td>
          </tr>
        `;

        tbody.append(row);
      });
    })
    .fail(function (jqxhr, textStatus, error) {
      console.error('Failed to load data.json:', textStatus, error);
    });
});
