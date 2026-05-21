var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_KecamatanGenteng_1 = new ol.format.GeoJSON();
var features_KecamatanGenteng_1 = format_KecamatanGenteng_1.readFeatures(json_KecamatanGenteng_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanGenteng_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanGenteng_1.addFeatures(features_KecamatanGenteng_1);
var lyr_KecamatanGenteng_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanGenteng_1, 
                style: style_KecamatanGenteng_1,
                popuplayertitle: 'Kecamatan Genteng',
                interactive: false,
                title: '<img src="styles/legend/KecamatanGenteng_1.png" /> Kecamatan Genteng'
            });
var format_haltebuffer60meterclipped_2 = new ol.format.GeoJSON();
var features_haltebuffer60meterclipped_2 = format_haltebuffer60meterclipped_2.readFeatures(json_haltebuffer60meterclipped_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_haltebuffer60meterclipped_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_haltebuffer60meterclipped_2.addFeatures(features_haltebuffer60meterclipped_2);
var lyr_haltebuffer60meterclipped_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_haltebuffer60meterclipped_2, 
                style: style_haltebuffer60meterclipped_2,
                popuplayertitle: 'halte buffer 60 meter clipped',
                interactive: false,
                title: '<img src="styles/legend/haltebuffer60meterclipped_2.png" /> halte buffer 60 meter clipped'
            });
var format_DaerahyangTerjangkauolehHalte_3 = new ol.format.GeoJSON();
var features_DaerahyangTerjangkauolehHalte_3 = format_DaerahyangTerjangkauolehHalte_3.readFeatures(json_DaerahyangTerjangkauolehHalte_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DaerahyangTerjangkauolehHalte_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DaerahyangTerjangkauolehHalte_3.addFeatures(features_DaerahyangTerjangkauolehHalte_3);
var lyr_DaerahyangTerjangkauolehHalte_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DaerahyangTerjangkauolehHalte_3, 
                style: style_DaerahyangTerjangkauolehHalte_3,
                popuplayertitle: 'Daerah yang Terjangkau oleh Halte',
                interactive: false,
                title: '<img src="styles/legend/DaerahyangTerjangkauolehHalte_3.png" /> Daerah yang Terjangkau oleh Halte'
            });
var format_Jalan_4 = new ol.format.GeoJSON();
var features_Jalan_4 = format_Jalan_4.readFeatures(json_Jalan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_4.addFeatures(features_Jalan_4);
var lyr_Jalan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_4, 
                style: style_Jalan_4,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_4.png" /> Jalan'
            });
var format_JalanyangDapatDijangkau400Meter_5 = new ol.format.GeoJSON();
var features_JalanyangDapatDijangkau400Meter_5 = format_JalanyangDapatDijangkau400Meter_5.readFeatures(json_JalanyangDapatDijangkau400Meter_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanyangDapatDijangkau400Meter_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanyangDapatDijangkau400Meter_5.addFeatures(features_JalanyangDapatDijangkau400Meter_5);
var lyr_JalanyangDapatDijangkau400Meter_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanyangDapatDijangkau400Meter_5, 
                style: style_JalanyangDapatDijangkau400Meter_5,
                popuplayertitle: 'Jalan yang Dapat Dijangkau (400 Meter)',
                interactive: false,
                title: '<img src="styles/legend/JalanyangDapatDijangkau400Meter_5.png" /> Jalan yang Dapat Dijangkau (400 Meter)'
            });
var format_HalteTransumKecGenteng_6 = new ol.format.GeoJSON();
var features_HalteTransumKecGenteng_6 = format_HalteTransumKecGenteng_6.readFeatures(json_HalteTransumKecGenteng_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteTransumKecGenteng_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteTransumKecGenteng_6.addFeatures(features_HalteTransumKecGenteng_6);
var lyr_HalteTransumKecGenteng_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteTransumKecGenteng_6, 
                style: style_HalteTransumKecGenteng_6,
                popuplayertitle: 'Halte Transum Kec. Genteng',
                interactive: true,
                title: '<img src="styles/legend/HalteTransumKecGenteng_6.png" /> Halte Transum Kec. Genteng'
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_KecamatanGenteng_1.setVisible(true);lyr_haltebuffer60meterclipped_2.setVisible(true);lyr_DaerahyangTerjangkauolehHalte_3.setVisible(true);lyr_Jalan_4.setVisible(true);lyr_JalanyangDapatDijangkau400Meter_5.setVisible(true);lyr_HalteTransumKecGenteng_6.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_KecamatanGenteng_1,lyr_haltebuffer60meterclipped_2,lyr_DaerahyangTerjangkauolehHalte_3,lyr_Jalan_4,lyr_JalanyangDapatDijangkau400Meter_5,lyr_HalteTransumKecGenteng_6];
lyr_KecamatanGenteng_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'LuasKel': 'LuasKel', });
lyr_haltebuffer60meterclipped_2.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Informasi': 'Informasi', 'Informas_1': 'Informas_1', 'Luas': 'Luas', 'Persentase': 'Persentase', });
lyr_DaerahyangTerjangkauolehHalte_3.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'LuasKel': 'LuasKel', 'Nama_Halte': 'Nama_Halte', 'Informasi': 'Informasi', 'Informas_1': 'Informas_1', 'LuasJangka': 'LuasJangka', 'Persentase': 'Persentase', });
lyr_Jalan_4.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_JalanyangDapatDijangkau400Meter_5.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Informasi': 'Informasi', 'Informas_1': 'Informas_1', 'type': 'type', 'start': 'start', });
lyr_HalteTransumKecGenteng_6.set('fieldAliases', {'Nama Halte': 'Nama Halte', 'Foto Desti': 'Foto Desti', 'Informasi Halte__RUTE': 'Informasi Halte__RUTE', 'Informasi Halte__Destinasi': 'Informasi Halte__Destinasi', });
lyr_KecamatanGenteng_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'LuasKel': 'TextEdit', });
lyr_haltebuffer60meterclipped_2.set('fieldImages', {'Nama_Halte': '', 'Informasi': '', 'Informas_1': '', 'Luas': '', 'Persentase': '', });
lyr_DaerahyangTerjangkauolehHalte_3.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'LuasKel': 'TextEdit', 'Nama_Halte': 'TextEdit', 'Informasi': 'TextEdit', 'Informas_1': 'TextEdit', 'LuasJangka': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_Jalan_4.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'railway': 'TextEdit', 'layer': 'TextEdit', 'oneway': 'TextEdit', 'name': 'TextEdit', 'smoothness': 'TextEdit', });
lyr_JalanyangDapatDijangkau400Meter_5.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Informasi': 'TextEdit', 'Informas_1': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_HalteTransumKecGenteng_6.set('fieldImages', {'Nama Halte': 'TextEdit', 'Foto Desti': 'ExternalResource', 'Informasi Halte__RUTE': 'TextEdit', 'Informasi Halte__Destinasi': 'TextEdit', });
lyr_KecamatanGenteng_1.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'LuasKel': 'no label', });
lyr_haltebuffer60meterclipped_2.set('fieldLabels', {'Nama_Halte': 'no label', 'Informasi': 'no label', 'Informas_1': 'no label', 'Luas': 'no label', 'Persentase': 'no label', });
lyr_DaerahyangTerjangkauolehHalte_3.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'LuasKel': 'no label', 'Nama_Halte': 'no label', 'Informasi': 'no label', 'Informas_1': 'no label', 'LuasJangka': 'no label', 'Persentase': 'no label', });
lyr_Jalan_4.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_JalanyangDapatDijangkau400Meter_5.set('fieldLabels', {'Nama_Halte': 'no label', 'Informasi': 'no label', 'Informas_1': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_HalteTransumKecGenteng_6.set('fieldLabels', {'Nama Halte': 'inline label - always visible', 'Foto Desti': 'inline label - always visible', 'Informasi Halte__RUTE': 'inline label - always visible', 'Informasi Halte__Destinasi': 'inline label - always visible', });
lyr_HalteTransumKecGenteng_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});