import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';

// ==========================================
// 1. ATURAN DATA (TYPESCRIPT INTERFACE)
// ==========================================
// Menentukan data apa saja yang wajib dikirim oleh Komponen Induk
interface ProfilCardProps {
  nama: string;
  peran: string;
  keahlian: string;
  warnaTema: string; // Mengirimkan warna kustom lewat props
}

// ==========================================
// 2. KOMPONEN ANAK (CHILD COMPONENT)
// ==========================================
// Menangkap data lewat 'props' dan menampilkannya dengan style yang rapi
const ProfilCard = (props: ProfilCardProps) => {
  return (
    // 'warnaTema' diambil dari props untuk mewarnai garis pinggir kartu secara dinamis
    <View style={[styles.card, { borderLeftColor: props.warnaTema }]}>
      <View style={styles.cardHeader}>
        <Text style={styles.textNama}>{props.nama}</Text>
        <Text style={[styles.textPeran, { color: props.warnaTema }]}>{props.peran}</Text>
      </View>
      <Text style={styles.textKeahlian}>⚡ {props.keahlian}</Text>
    </View>
  );
};

// ==========================================
// 3. KOMPONEN INDUK (PARENT COMPONENT)
// ==========================================
// Halaman utama yang memanggil Komponen Anak dan menyuapi datanya
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Bagian Judul Aplikasi */}
      <View style={styles.header}>
        <Text style={styles.title}>Tim Pengembang Aplikasi</Text>
        <Text style={styles.subtitle}>Tugas 1 Praktikum • Props & Styling</Text>
      </View>

      {/* Bagian Konten Tempat Kartu-Kartu Berada */}
      <View style={styles.content}>
        
        {/* Kartu 1: Mengirim data ke Child dengan tema warna Biru (#0284c7) */}
        <ProfilCard 
          nama="Alex Supriadi" 
          peran="UI/UX Designer" 
          keahlian="Figma, Wireframing, User Research"
          warnaTema="#0284c7"
        />

        {/* Kartu 2: Mengirim data ke Child dengan tema warna Ungu (#7c3aed) */}
        <ProfilCard 
          nama="Rani Permata" 
          peran="Frontend Developer" 
          keahlian="React Native, TypeScript, Tailwind"
          warnaTema="#7c3aed"
        />

        {/* Kartu 3: Mengirim data ke Child dengan tema warna Hijau Toska (#0d9488) */}
        <ProfilCard 
          nama="Bagas Pratama" 
          peran="Backend Engineer" 
          keahlian="Node.js, PostgreSQL, REST API"
          warnaTema="#0d9488"
        />

      </View>

      {/* Bagian Kaki / Footer */}
      <Text style={styles.footer}>Expo Go App • TypeScript Template</Text>
    </SafeAreaView>
  );
}

// ==========================================
// 4. DESAIN TAMPILAN (STYLE SHEET)
// ==========================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc', // Warna abu-abu super terang (kesan bersih dan premium)
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800', // Font ekstra tebal untuk judul utama
    color: '#0f172a',  // Warna biru gelap pekat
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',  // Warna abu-abu kalem untuk sub-judul
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center', // Membuat semua kartu otomatis kumpul di tengah layar HP
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,        // Sudut melengkung halus yang modern
    padding: 20,
    marginVertical: 10,
    borderLeftWidth: 6,      // Memberikan aksen garis vertikal tebal di sisi kiri kartu
    // Rumus bayangan (Shadow) tipis transparan agar terlihat elegan (tidak kaku)
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,            // Bayangan khusus Android
  },
  cardHeader: {
    marginBottom: 12,
  },
  textNama: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  textPeran: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase', // Mengubah teks peran otomatis jadi huruf kapital semua
    letterSpacing: 1,
    marginTop: 2,
  },
  textKeahlian: {
    fontSize: 13,
    color: '#475569',
    backgroundColor: '#f1f5f9', // Background abu-abu tipis untuk teks keahlian
    padding: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 20,
  },
});