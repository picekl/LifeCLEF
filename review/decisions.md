# Historical link decisions

Changed 13 of the 17 missing destinations and 49 of the 127 inconclusive destinations. The other 82 retain their original URLs. A retained link may be valid even when an automated check failed.

See [initial checks](baseline.json) for page locations and [post-change checks](links.md) for updated responses. The generator updates href attributes without modifying the original archive records.

## not-found (17)

| Original | Destination | Evidence |
| --- | --- | --- |
| `http://avmediasearch.eu/` | [Replacement](https://www.ifs.tuwien.ac.at/~andi/projects/archived_mirrors/chorus_avmediasearch.eu/) | TU Wien preserves the original AVmediaSearch.eu CHORUS+ homepage in its project archives. |
| `http://chelsa-climate.org/downloads/` | [Replacement](https://www.wdc-climate.de/ui/entry?acronym=CHELSA_v1_1) | The World Data Center for Climate lists the exact CHELSA version 1.1 climatologies cited by GeoLifeCLEF 2017. |
| `http://clef2018.clef-initiative.eu/index.php?page=Pages%2Fprogramme.html` | Retained | The 2018 CLEF host serves a Scaleway placeholder. No full archived conference programme was verified. |
| `http://clef2019.clef-initiative.eu/index.php?page=Pages%2Fconference_session.html` | [Replacement](https://clef2019.clef-initiative.eu/index2c19.html?page=Pages/conference_session.html) | The archived CLEF 2019 navigation links to this static copy of Conference Sessions. |
| `http://lifeclef.org/2014` | Retained | The original 2014 registration form is gone. Registration closed with that edition. |
| `http://medgift.hevs.ch/silverstripe/index.php/team/henning-mueller/` | [Replacement](https://medgift.hevs.ch/wordpress/team/henning-mueller/) | The MedGIFT team directory now links to this profile for Henning Müller. |
| `http://medgift.hevs.ch/silverstripe/index.php/team/ivan-eggel/` | [Replacement](https://medgift.hevs.ch/wordpress/team/ivan-eggel/) | The MedGIFT LaMIA project links to this team profile for Ivan Eggel. |
| `http://medgift.hevs.ch:8080/ImageClefEvents/` | Retained | The original ImageCLEF event registration service on port 8080 returned 404. No equivalent historical form was verified. |
| `http://professionnels.ign.fr/bdortho` | [Replacement](https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO) | The IGN BD ORTHO product URL at geoservices.ign.fr/bdortho redirects to this dataset. |
| `http://www-rocq.inria.fr/~ajoly/index.php` | [Replacement](https://www-sop.inria.fr/members/Alexis.Joly/) | Alexis Joly’s current Inria homepage identifies him as founder and general chair of LifeCLEF. |
| `http://www-sop.inria.fr/members/Alexis.Joly/Lifeclef2014.pdf` | [Replacement](https://inria.hal.science/hal-01075770v1) | Alexis Joly’s Inria bibliography links the exact 2014 chapter and DOI to this HAL record. Label as a paper record, since it is not a direct PDF. |
| `http://www-sop.inria.fr/members/Alexis.Joly/Lifeclef2016.pdf` | [Replacement](https://hal.science/hal-01373781/file/Lifeclef2016%20%281%29.pdf) | Alexis Joly’s Inria bibliography links this 2016 overview file directly. HAL returned HTTP 200 and application/pdf. |
| `http://www.cgiar-csi.org/data/global-aridity-and-pet-database` | [Replacement](https://csidotinfo.wordpress.com/data/global-aridity-and-pet-database/) | CGIAR-CSI hosts the original Global Aridity and PET Database page at the same path on WordPress. Drop the old fragment. |
| `http://www.inria.fr/en/teams/zenith` | [Replacement](https://team.inria.fr/zenith/) | The LIRMM Zenith project URL redirects to this Inria team site for Scientific Data Management. |
| `http://www.kky.zcu.cz/cs/people/hruz-marek` | [Replacement](https://kky-sw.zcu.cz/cs/people/hruz-marek) | The same Czech department profile path on the university’s kky-sw host identifies Ing. Marek Hrúz, Ph.D. |
| `http://www.theplantlist.org/` | [Replacement](https://zenodo.org/records/19866388) | Zenodo preserves The Plant List 1.1 final dataset, the checklist available for the 2017 pilot. Label as the archived dataset. |
| `https://www.ecir2021.eu/` | Retained | Both ECIR 2021 homepage variants return 404. No verified mirror of the conference site was found. |

## dns (9)

| Original | Destination | Evidence |
| --- | --- | --- |
| `http://f4k.nchc.org.tw/ucat/nas/fishclef_test_browse/tasks/subtask_4/example_output.xml` | [Replacement](https://web.archive.org/web/20140517112638id_/http://f4k.nchc.org.tw:80/ucat/nas/fishclef_test_browse/tasks/subtask_4/example_output.xml) | Verified Wayback capture. Raw 2014 XML capture starts with fishclef task 4. |
| `http://fishbase.sinica.edu.tw/summary/4739` | [Replacement](https://www.fishbase.se/summary/4739) | HTTP 200 or 206. FishBase record 4739 identifies Acanthurus nigrofuscus. |
| `http://floristic.org/` | [Replacement](https://web.archive.org/web/20170522120011/http://floristic.org/) | Verified Wayback capture. 2017 Floris’Tic homepage predating the domain parking page. |
| `http://www.fish4knowledge.eu` | [Replacement](https://homepages.inf.ed.ac.uk/rbf/fish4knowledge/) | HTTP 200 or 206. University of Edinburgh Fish4Knowledge project homepage. |
| `http://www.plantnet-project.org/` | [Replacement](https://plantnet.org/) | HTTP 200 or 206. Official Pl@ntNet project homepage. |
| `http://www.plantnet-project.org/papyrus.php?langue=en` | [Replacement](https://plantnet.org/en/) | HTTP 200 or 206. Official English Pl@ntNet project homepage. |
| `https://www.crowdai.org` | [Replacement](https://www.aicrowd.com) | HTTP 200 or 206. AIcrowd is the successor to crowdAI, confirmed by its launch announcement. |
| `https://www.crowdai.org/challenges/lifeclef-2019-bird-detection` | [Replacement](https://www.aicrowd.com/challenges/lifeclef-2019-bird-recognition) | HTTP 200 or 206. LifeCLEF 2019 Bird Recognition matches the five-second detection task in Ithaca and Colombia. |
| `https://www.crowdai.org/challenges/lifeclef-2019-plant` | [Replacement](https://www.aicrowd.com/challenges/lifeclef-2019-plant) | HTTP 200 or 206. AIcrowd hosts the 2019 Plant challenge at the same path. |

## tls (13)

| Original | Destination | Evidence |
| --- | --- | --- |
| `https://cvpr2024.thecvf.com/` | [Replacement](https://cvpr.thecvf.com/Conferences/2024) | HTTP 200 or 206. Official CVPR 2024 conference page on the current CVF domain. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-PubTestMetadata.csv` | Retained | HTTP only. Same host and path returned 206 with expected CSV columns. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-TrainMetadata-HM.csv` | Retained | HTTP only. Same host and path returned 206 with expected CSV columns. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-TrainMetadata-iNat.csv` | Retained | HTTP only. Same host and path returned 206 with expected CSV columns. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-ValMetadata.csv` | Retained | HTTP only. Same host and path returned 206 with expected CSV columns. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-pubtest.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-train-large_size.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-train-medium_size.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-train-small_size.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-trainHMP.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-val-large_size.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-val-medium_size.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |
| `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-val-small_size.tar.gz` | Retained | HTTP only. Same host and path returned 206 with a gzip signature. HTTPS has a self-signed certificate. Review before using insecure downloads. Retained HTTPS to avoid downgrading the download. |

## timeout (20)

| Original | Destination | Evidence |
| --- | --- | --- |
| `http://clef2014.clef-initiative.eu/index.php?page=Pages%2Finstructions_for_authors.html` | [Replacement](https://web.archive.org/web/20210918192119/http://clef2014.clef-initiative.eu/index.php?page=Pages/instructions_for_authors.html) | Verified Wayback capture. 2014 author instructions in the official CLEF site capture. |
| `http://clef2021.clef-initiative.eu/` | [Replacement](https://web.archive.org/web/20250614020100/http://clef2021.clef-initiative.eu/) | Verified Wayback capture. CLEF 2021 official conference homepage. |
| `http://clef2021.clef-initiative.eu/index.php?page=Pages%2Fprogramme.html` | [Replacement](https://web.archive.org/web/20240424053150/http://clef2021.clef-initiative.eu/index.php?page=Pages/programme.html) | Verified Wayback capture. CLEF 2021 programme heading and schedule. |
| `http://osr-cesbio.ups-tlse.fr/~oso/posts/2017-03-30-carte-s2-2016/` | [Replacement](https://www.cesbio.cnrs.fr/multitemp/la-premiere-carte-doccupation-des-sols-2016-de-la-france-avec-sentinel-2/) | HTTP 200 or 206. CESBIO explicitly reproduces the OSO blog post dated 30 March 2017. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2017/main/` | [Replacement](https://web.archive.org/web/20191022162230/http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2017/main/) | Verified Wayback capture. 2019 directory index for GeoLifeCLEF2017/main. Linked files untested. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2017/short/` | [Replacement](https://web.archive.org/web/20191022162237/http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2017/short/) | Verified Wayback capture. 2019 directory index for GeoLifeCLEF2017/short. Linked files untested. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2018/` | Retained | LIRMM timed out. No Wayback capture for this path. Matching Pl@ntNet path returned 404. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/GLC_2018.csv` | Retained | LIRMM timed out. No Wayback capture for this path. Matching Pl@ntNet path returned 404. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/PL_complete.csv` | Retained | LIRMM timed out. No Wayback capture for this path. Matching Pl@ntNet path returned 404. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/PL_trusted.csv` | Retained | LIRMM timed out. No Wayback capture for this path. Matching Pl@ntNet path returned 404. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/noPlant.csv` | Retained | LIRMM timed out. No Wayback capture for this path. Matching Pl@ntNet path returned 404. |
| `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/rasters%20GLC19/` | Retained | LIRMM timed out. No Wayback capture for this path. Matching Pl@ntNet path returned 404. |
| `http://sabiod.org/` | [Replacement](https://web.archive.org/web/20170601132738/http://sabiod.univ-tln.fr/) | Verified Wayback capture. SABIOD homepage on the university alias, with sabiod.org masthead link. |
| `http://sabiod.org/SBCP` | Retained | No verified SBCP test set mirror or Wayback capture. SABIOD server did not respond. |
| `http://sabiod.org/nips4b/` | [Replacement](https://web.archive.org/web/20170613004003/http://sabiod.univ-tln.fr:80/nips4b/) | Verified Wayback capture. NIPS4B workshop homepage on the SABIOD university alias. |
| `http://sabiod.univ-tln.fr/` | [Replacement](https://web.archive.org/web/20240719051615/https://sabiod.univ-tln.fr/) | Verified Wayback capture. Original SABIOD site capture. |
| `http://sabiod.univ-tln.fr/ICML4B2013_book.pdf` | [Replacement](https://web.archive.org/web/20201021014751/http://sabiod.univ-tln.fr/ICML4B2013_book.pdf) | Verified Wayback capture. Original ICML4B 2013 book capture returned PDF bytes. |
| `http://sabiod.univ-tln.fr/icml2013/challenge_description.html` | [Replacement](https://web.archive.org/web/20240330134540/http://sabiod.univ-tln.fr/icml2013/challenge_description.html) | Verified Wayback capture. Original ICML 2013 technical challenge description. |
| `http://sabiod.univ-tln.fr/nips4b/challenge1.html` | [Replacement](https://web.archive.org/web/20240719053120/http://sabiod.univ-tln.fr/nips4b/challenge1.html) | Verified Wayback capture. Original NIPS4B first challenge page. |
| `https://www.fsa.usda.gov/programs-and-services/aerial-photography/imagery-programs/naip-imagery/` | [Replacement](https://web.archive.org/web/20220303174829/https://www.fsa.usda.gov/programs-and-services/aerial-photography/imagery-programs/naip-imagery/) | Verified Wayback capture. Original USDA NAIP Imagery page capture. |

## redirect-loop (2)

| Original | Destination | Evidence |
| --- | --- | --- |
| `http://publications.hevs.ch/index.php/attachments/single/1168` | [Replacement](https://hal.science/hal-01629191v1/file/Lifeclef2017_BlankVersion.pdf) | The HES-SO attachment loops. The HAL PDF title page confirms the 2017 LifeCLEF lab overview by Joly et al. |
| `http://publications.hevs.ch/index.php/attachments/single/931` | [Replacement](https://inria.hal.science/hal-01182782v1/document) | The HES-SO attachment loops. The Inria HAL PDF title page confirms the 2015 LifeCLEF overview by Joly et al. |

## restricted-or-unsupported (40)

| Original | Destination | Evidence |
| --- | --- | --- |
| `http://dl.acm.org/ft_gateway.cfm?id=2390843&ftid=1305119&dwn=1` | [Replacement](https://doi.org/10.1145/2390832.2390843) | Crossref identifies ACM article 2390843 as Multi-organ plant identification. The DOI replaces the blocked file gateway but full text may require access. |
| `http://groups.inf.ed.ac.uk/f4k/` | [Replacement](https://homepages.inf.ed.ac.uk/rbf/fish4knowledge/) | University of Edinburgh project homepage returned 200 with the Fish4Knowledge title. |
| `http://ptak.felk.cvut.cz/personal/sulcmila/models/LifeCLEF2018/` | Retained | CVUT model directory returned 403 over HTTP and HTTPS failed to connect. No verified mirror of the 2018 weights found. |
| `http://www.fishbase.org/summary/5110` | [Replacement](https://www.fishbase.se/summary/5110) | FishBase Sweden returned 200 for the same record and confirmed Dascyllus aruanus. |
| `http://www.fishbase.org/summary/5448` | [Replacement](https://www.fishbase.se/summary/5448) | FishBase Sweden returned 200 for the same record and confirmed Amphiprion clarkii. |
| `http://www.fishbase.org/summary/5576` | [Replacement](https://www.fishbase.se/summary/5576) | FishBase Sweden returned 200 for the same record and confirmed Chaetodon speculum. |
| `http://www.fishbase.org/summary/5578` | [Replacement](https://www.fishbase.se/summary/5578) | FishBase Sweden returned 200 for the same record and confirmed Chaetodon trifascialis. |
| `http://www.fishbase.org/summary/5708` | [Replacement](https://www.fishbase.se/summary/5708) | FishBase Sweden returned 200 for the same record and confirmed Neoglyphidodon nigroris. |
| `http://www.fishbase.org/summary/5709` | [Replacement](https://www.fishbase.se/summary/5709) | FishBase Sweden returned 200 for the same record and confirmed Plectroglyphidodon dickii. |
| `http://www.fishbase.org/summary/7306` | [Replacement](https://www.fishbase.se/summary/7306) | FishBase Sweden returned 200 for the same record and confirmed Myripristis kuntee. |
| `http://www.fishbase.org/summary/Chromis-chrysura.html` | [Replacement](https://www.fishbase.se/summary/Chromis-chrysura.html) | FishBase Sweden returned 200 for the same record and confirmed Chromis chrysura. |
| `http://www.fishbase.org/summary/Zebrasoma-scopas.html` | [Replacement](https://www.fishbase.se/summary/Zebrasoma-scopas.html) | FishBase Sweden returned 200 for the same record and confirmed Zebrasoma scopas. |
| `http://www.fishbase.us/summary/5636` | [Replacement](https://www.fishbase.se/summary/5636) | FishBase Sweden returned 200 for the same record and confirmed Hemigymnus melapterus. |
| `http://www.fishbase.us/summary/6630` | [Replacement](https://www.fishbase.se/summary/6630) | FishBase Sweden returned 200 for the same record and confirmed Abudefduf vaigiensis. |
| `http://www.gbif.org` | [Replacement](https://www.gbif.org/) | GBIF lists this HTTPS homepage. Automated requests received a Cloudflare 403. |
| `http://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c` | [Replacement](https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c) | The GBIF API and indexed GBIF page identify this exact UUID as GBIF Backbone Taxonomy. HTTPS page blocks automated checks. |
| `http://www.worldclim.org/version1` | [Replacement](https://www.worldclim.org/data/v1.4/worldclim14.html) | Official WorldClim 1.4 archive documentation returned 200 for the legacy version 1 product. |
| `https://doi.org/10.15468/dl.1svgnx` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023937-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.bpst9c` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023540-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.d9vgqp` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023539-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.feenmn` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023941-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.ftdyfi` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023518-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.pzgnxq` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023943-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.vqsrdc` | Retained | DataCite confirms this DOI for GBIF occurrence download 0001370-171020152545675. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.wrhgft` | Retained | DataCite confirms this DOI for GBIF occurrence download 0001358-171020152545675. Retain the DOI despite the GBIF access restriction. |
| `https://doi.org/10.15468/dl.xsqc29` | Retained | DataCite confirms this DOI for GBIF occurrence download 0023534-181108115102211. Retain the DOI despite the GBIF access restriction. |
| `https://learnopencv.com/mean-average-precision-map-object-detection-model-evaluation-metric/` | Retained | The original LearnOpenCV article is indexed at this exact URL as Mean Average Precision (mAP) in Object Detection. Automated checks returned 403. |
| `https://lta.cr.usgs.gov/SRTMVF` | [Replacement](https://doi.org/10.5066/F7F76B1X) | USGS and DataCite both identify this DOI as SRTM Void Filled, the specific SRTMVF elevation product. |
| `https://www.birds.cornell.edu/ccb/holger-klinck/` | [Replacement](https://www.birds.cornell.edu/home/staff/holger-klinck/) | Cornell’s indexed staff profile names Holger Klinck and the Center for Conservation Bioacoustics. Automated checks returned 403. |
| `https://www.birds.cornell.edu/home/` | Retained | Cornell’s current homepage is indexed at this exact URL. Automated checks returned 403. |
| `https://www.birds.cornell.edu/home/staff/stefan-kahl/` | [Replacement](https://www.birds.cornell.edu/home/staff/stefan-kahl-2/) | Cornell’s current indexed staff profile confirms Stefan Kahl at the suffixed URL. Automated checks returned 403. |
| `https://www.fishbase.org` | [Replacement](https://www.fishbase.se/) | The Swedish FishBase homepage and its Search FishBase destination both returned 200. |
| `https://www.gbif.org` | Retained | The official GBIF home URL is already correct. Cloudflare rejected automated checks. |
| `https://www.gbif.org/` | Retained | The official GBIF home URL is already correct. Cloudflare rejected automated checks. |
| `https://www.mdpi.com/1424-8220/22/2/633` | [Replacement](https://pmc.ncbi.nlm.nih.gov/articles/PMC8779018/) | PubMed Central returned the full article Automatic Fungi Recognition: Deep Learning Meets Mycology with matching DOI 10.3390/s22020633. |
| `https://www.unige.ch/` | Retained | The University of Geneva homepage returned 403. No distinct equivalent homepage verified. |
| `https://www.unige.ch/medecine/isg/en/staff/andrew-durso/` | Retained | UNIGE lists Andrew Durso among former members. No equivalent individual profile was verified. |
| `https://www.unige.ch/medecine/isg/en/staff/isabelle-bolon/` | [Replacement](https://www.unige.ch/medecine/isg/staff/current-members/isabelle-bolon) | UNIGE’s indexed Institute of Global Health directory confirms the individual profile for Isabelle Bolon. Automated checks returned 403. |
| `https://www.unige.ch/medecine/isg/en/staff/rafael-ruiz-de-castaneda/` | [Replacement](https://www.unige.ch/medecine/isg/staff/current-members/rafael-ruiz-de-castaneda) | UNIGE’s indexed Institute of Global Health directory confirms the individual profile for Rafael Ruiz de Castañeda. Automated checks returned 403. |
| `https://www.worldclim.org/bioclim` | [Replacement](https://www.worldclim.org/data/bioclim.html) | Official WorldClim Bioclimatic variables documentation returned 200. |

## http-error (43)

| Original | Destination | Evidence |
| --- | --- | --- |
| `http://www.tela-botanica.org/appli:cel-img:000015600XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000018114XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000026690XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000027113XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000027409XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000028620XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000032898XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000040940XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000050898XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000065953XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000065958XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000067108XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000069181XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000069409XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000070068XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000073372XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000087600XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000090565XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000091749XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000092484XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000092909XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000093748XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000110159XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000111130XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000116877XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000116894XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000132765XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000133409XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000133683XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000155003XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000155936XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000155955XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000156540XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000158123XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:cel-img:000191950XS.jpg` | Retained | HTTPS check returned 503 text/html; charset=utf-8. The corresponding CEL image ID on api.tela-botanica.org returned 503 application/json; charset=utf-8. No verified copy of this photograph. |
| `http://www.tela-botanica.org/appli:identiplante` | Retained | HTTPS check returned 503 text/html; charset=utf-8. No confirmed equivalent on the Tela Botanica site. |
| `http://www.tela-botanica.org/appli:pictoflora` | Retained | HTTPS check returned 503 text/html; charset=utf-8. No confirmed equivalent on the Tela Botanica site. |
| `http://www.tela-botanica.org/site:accueil?langue=en` | Retained | HTTPS check returned 503 text/html; charset=utf-8. No confirmed equivalent on the Tela Botanica site. |
| `https://doi.org/10.57745/ZDNOGF` | Retained | HTTPS check returned 302 text/html;charset=utf-8. DataCite confirms the EPOP training dataset DOI at https://api.datacite.org/dois/10.57745/ZDNOGF. Keep the persistent identifier. |
| `https://earthexplorer.usgs.gov/` | Retained | HTTPS check returned 503 text/html. USGS still directs users here at https://www.usgs.gov/landsat-missions/landsat-data-access. |
| `https://www.linkedin.com/in/daniellabiffiphd` | Retained | LinkedIn returned 999 to the previous automated check. Profile identity cannot be verified from this response. Retain the original profile. |
| `https://www.linkedin.com/in/julienchamp/?originalSubdomain=fr` | Retained | LinkedIn returned 999 to the previous automated check. Profile identity cannot be verified from this response. Retain the original profile. |
| `https://www.linkedin.com/in/vojtech-cermak-24a173114` | Retained | LinkedIn returned 999 to the previous automated check. Profile identity cannot be verified from this response. Retain the original profile. |
