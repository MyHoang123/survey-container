import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 25,
    fontSize: 10
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  logo: {
    width: 80,
    height: 40
  },
  header: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold"
  },

  sectionTitle: {
    backgroundColor: "#5abff5",
    padding: 5,
    fontWeight: "bold",
    marginTop: 10
  },
  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10
  },

  imageBox: {
    width: "48%",
    marginBottom: 10,
    marginRight: "2%"
  },

  image: {
    width: "100%",
    height: 180
  },
  table: {
    borderWidth: 1,
    borderColor: "#000",
    marginBottom: 10
  },

  row: {
    flexDirection: "row"
  },

  cell: {
    flex: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    padding: 4
  },

  footer: {
    position: "absolute",
    bottom: 10,
    right: 20,
    fontSize: 9
  }
});

export const InspectionPDF = ({ isModalOpen, content, Images }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>SP-ITC SURVEY</Text>
        <Image
          src={'/logoITC1.png'}
          style={styles.logo}
        />
      </View>
      <Text>{isModalOpen.SurveyDate}</Text>
      <Text style={styles.sectionTitle}>
        CONTAINER DETAILS
      </Text>

      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={styles.cell}>Container No.</Text>
          <Text style={styles.cell}>Operator</Text>
          <Text style={styles.cell}>Container Type</Text>
          <Text style={styles.cell}>Production Year</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.cell}>{isModalOpen.CNTRNo}</Text>
          <Text style={styles.cell}>{isModalOpen.OprID}</Text>
          <Text style={styles.cell}>DRY</Text>
          <Text style={styles.cell}>{isModalOpen.SZTP}</Text>
        </View>
      </View>
      <View style={styles.imageGrid}>
        {Images.map((img, index) => (
                <View key={index} style={styles.imageBox}>
                  <Image src={`${import.meta.env.VITE_API_URL}/public/${img.PATH}`} style={styles.image} />
                </View>
          ))}
      </View>
      <Text style={styles.sectionTitle}>
        DAMAGE DETAILS
      </Text>
      {content.map((d, i) => (
        <View key={d.ID} style={styles.table}>
          <View style={styles.row}>
            <Text style={styles.cell}>Damage</Text>
            <Text style={styles.cell}>Repair Type</Text>
            <Text style={styles.cell}>Surveyor</Text>
            <Text style={styles.cell}>Last Added</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.cell}>{d.COMP_ID}</Text>
            <Text style={styles.cell}>{d.REP_ID}</Text>
            <Text style={styles.cell}>{isModalOpen.SurveyBy}</Text>
            <Text style={styles.cell}>{new Date(isModalOpen.SurveyDate).toLocaleString('vi-VN', {
              timeZone: 'Asia/Ho_Chi_Minh',
              hour12: false
            })}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.cell}>
              Description: {d.NOTE}
            </Text>
          </View>
          <View style={styles.imageGrid}>
            {d.Image.map((img, index) => (
              <View key={index} style={styles.imageBox}>
                <Image src={`${import.meta.env.VITE_API_URL}/public/${img.PATH}`} style={styles.image} />
              </View>
            ))}
          </View>
        </View>
      ))}
      <Text
        style={styles.footer}
        render={({ pageNumber, totalPages }) =>
          `Page ${pageNumber} of ${totalPages}`
        }
        fixed
      />

    </Page>
  </Document>
);