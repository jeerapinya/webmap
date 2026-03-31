var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_localmuseumBKK_1 = new ol.format.GeoJSON();
var features_localmuseumBKK_1 = format_localmuseumBKK_1.readFeatures(json_localmuseumBKK_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_localmuseumBKK_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_localmuseumBKK_1.addFeatures(features_localmuseumBKK_1);
var lyr_localmuseumBKK_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_localmuseumBKK_1, 
                style: style_localmuseumBKK_1,
                popuplayertitle: 'local museum BKK',
                interactive: true,
                title: '<img src="styles/legend/localmuseumBKK_1.png" /> local museum BKK'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_localmuseumBKK_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_localmuseumBKK_1];
lyr_localmuseumBKK_1.set('fieldAliases', {'id_local': 'id_local', 'name': 'name', 'dcode': 'dcode', 'dname': 'dname', 'address': 'address', 'tel': 'tel', 'lat': 'lat', 'lng': 'lng', });
lyr_localmuseumBKK_1.set('fieldImages', {'id_local': 'Range', 'name': 'TextEdit', 'dcode': 'Range', 'dname': 'TextEdit', 'address': 'TextEdit', 'tel': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', });
lyr_localmuseumBKK_1.set('fieldLabels', {'id_local': 'no label', 'name': 'no label', 'dcode': 'no label', 'dname': 'no label', 'address': 'no label', 'tel': 'no label', 'lat': 'no label', 'lng': 'no label', });
lyr_localmuseumBKK_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});