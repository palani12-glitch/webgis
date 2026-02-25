var wms_layers = [];

var format_LOTFINAL_0 = new ol.format.GeoJSON();
var features_LOTFINAL_0 = format_LOTFINAL_0.readFeatures(json_LOTFINAL_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LOTFINAL_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LOTFINAL_0.addFeatures(features_LOTFINAL_0);
var lyr_LOTFINAL_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LOTFINAL_0, 
                style: style_LOTFINAL_0,
                popuplayertitle: 'LOT FINAL',
                interactive: true,
                title: '<img src="styles/legend/LOTFINAL_0.png" /> LOT FINAL'
            });
var format_TANDASEMPADANGABUNG_1 = new ol.format.GeoJSON();
var features_TANDASEMPADANGABUNG_1 = format_TANDASEMPADANGABUNG_1.readFeatures(json_TANDASEMPADANGABUNG_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANDASEMPADANGABUNG_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANDASEMPADANGABUNG_1.addFeatures(features_TANDASEMPADANGABUNG_1);
var lyr_TANDASEMPADANGABUNG_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANDASEMPADANGABUNG_1, 
                style: style_TANDASEMPADANGABUNG_1,
                popuplayertitle: 'TANDA SEMPADAN GABUNG',
                interactive: true,
                title: '<img src="styles/legend/TANDASEMPADANGABUNG_1.png" /> TANDA SEMPADAN GABUNG'
            });

lyr_LOTFINAL_0.setVisible(true);lyr_TANDASEMPADANGABUNG_1.setVisible(true);
var layersList = [lyr_LOTFINAL_0,lyr_TANDASEMPADANGABUNG_1];
lyr_LOTFINAL_0.set('fieldAliases', {'NO_LOT': 'NO_LOT', 'AREA': 'AREA', 'layer': 'layer', 'path': 'path', 'tsp — ha': 'tsp — ha', 'tsp — _1': 'tsp — _1', 'tsp — pe': 'tsp — pe', });
lyr_TANDASEMPADANGABUNG_1.set('fieldAliases', {'FID': 'FID', 'NO_LOT': 'NO_LOT', 'AREA': 'AREA', 'vertex_ind': 'vertex_ind', 'vertex_par': 'vertex_par', 'vertex_p_1': 'vertex_p_1', 'vertex_p_2': 'vertex_p_2', 'distance': 'distance', 'angle': 'angle', 'B': 'B', 'U': 'U', 'layer': 'layer', 'path': 'path', });
lyr_LOTFINAL_0.set('fieldImages', {'NO_LOT': 'TextEdit', 'AREA': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'tsp — ha': 'TextEdit', 'tsp — _1': 'TextEdit', 'tsp — pe': 'TextEdit', });
lyr_TANDASEMPADANGABUNG_1.set('fieldImages', {'FID': 'TextEdit', 'NO_LOT': 'TextEdit', 'AREA': 'TextEdit', 'vertex_ind': 'TextEdit', 'vertex_par': 'TextEdit', 'vertex_p_1': 'TextEdit', 'vertex_p_2': 'TextEdit', 'distance': 'TextEdit', 'angle': 'TextEdit', 'B': 'TextEdit', 'U': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_LOTFINAL_0.set('fieldLabels', {'NO_LOT': 'no label', 'AREA': 'no label', 'layer': 'no label', 'path': 'no label', 'tsp — ha': 'no label', 'tsp — _1': 'no label', 'tsp — pe': 'no label', });
lyr_TANDASEMPADANGABUNG_1.set('fieldLabels', {'FID': 'no label', 'NO_LOT': 'header label - visible with data', 'AREA': 'no label', 'vertex_ind': 'no label', 'vertex_par': 'no label', 'vertex_p_1': 'no label', 'vertex_p_2': 'no label', 'distance': 'no label', 'angle': 'no label', 'B': 'no label', 'U': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_TANDASEMPADANGABUNG_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});