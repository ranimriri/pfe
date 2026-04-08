"""
Seed script to create demo data for AesthetiCare.
Run: python manage.py shell < seed_data.py
"""
import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
from accounts.models import DoctorProfile, PatientProfile
from clinics.models import Clinic
from treatments.models import Treatment
from appointments.models import Appointment, TimeSlot
from billing.models import Invoice
from reviews.models import Review
from inventory.models import Product
from datetime import date, time, timedelta

User = get_user_model()

print("🌱 Seeding AesthetiCare database...")

# --- Create Clinics ---
clinic1 = Clinic.objects.create(
    name="AesthetiCare Premium Clinic",
    address="123 Avenue Habib Bourguiba, Tunis",
    phone="+216 71 123 456",
    email="contact@aestheticare.tn",
    description="Leading aesthetic medicine clinic in Tunis offering premium treatments.",
    working_hours_start=time(9, 0),
    working_hours_end=time(18, 0),
)

clinic2 = Clinic.objects.create(
    name="GlowSkin Center",
    address="45 Rue de la Liberté, Sousse",
    phone="+216 73 654 321",
    email="info@glowskin.tn",
    description="Modern skin care and beauty center in Sousse.",
    working_hours_start=time(8, 30),
    working_hours_end=time(17, 30),
)
print("✅ Clinics created")

# --- Create Admin ---
admin_user = User.objects.create_superuser(
    username='admin',
    email='admin@aestheticare.tn',
    password='admin123',
    first_name='Admin',
    last_name='AesthetiCare',
    role='ADMIN',
)
print("✅ Admin created (admin / admin123)")

# --- Create Doctors ---
doc1_user = User.objects.create_user(
    username='dr.sarah',
    email='sarah@aestheticare.tn',
    password='doctor123',
    first_name='Sarah',
    last_name='Ben Ali',
    role='DOCTOR',
    phone='+216 20 111 222',
)
doc1 = DoctorProfile.objects.create(
    user=doc1_user,
    specialization='Dermatology & Aesthetics',
    bio='10+ years of experience in aesthetic dermatology. Specialized in anti-aging and skin rejuvenation.',
    experience_years=10,
    clinic=clinic1,
)

doc2_user = User.objects.create_user(
    username='dr.ahmed',
    email='ahmed@aestheticare.tn',
    password='doctor123',
    first_name='Ahmed',
    last_name='Trabelsi',
    role='DOCTOR',
    phone='+216 20 333 444',
)
doc2 = DoctorProfile.objects.create(
    user=doc2_user,
    specialization='Plastic Surgery',
    bio='Board-certified plastic surgeon specializing in facial aesthetics and body contouring.',
    experience_years=15,
    clinic=clinic1,
)

doc3_user = User.objects.create_user(
    username='dr.leila',
    email='leila@glowskin.tn',
    password='doctor123',
    first_name='Leila',
    last_name='Mansouri',
    role='DOCTOR',
    phone='+216 20 555 666',
)
doc3 = DoctorProfile.objects.create(
    user=doc3_user,
    specialization='Laser & Skin Care',
    bio='Expert in laser treatments and chemical peels. Passionate about skin health.',
    experience_years=8,
    clinic=clinic2,
)
print("✅ Doctors created (dr.sarah, dr.ahmed, dr.leila / doctor123)")

# --- Create Time Slots ---
for doc in [doc1, doc2, doc3]:
    for day in range(0, 6):  # Mon-Sat
        for hour in range(9, 17):
            TimeSlot.objects.create(
                doctor=doc, day_of_week=day,
                start_time=time(hour, 0),
                end_time=time(hour + 1, 0),
            )
print("✅ Time slots created")

# --- Create Patients ---
pat1_user = User.objects.create_user(
    username='patient1',
    email='amira@email.com',
    password='patient123',
    first_name='Amira',
    last_name='Khaldi',
    role='PATIENT',
    phone='+216 25 111 222',
)
pat1 = PatientProfile.objects.create(
    user=pat1_user,
    medical_history='No significant medical history.',
    allergies='None',
    blood_type='A+',
)

pat2_user = User.objects.create_user(
    username='patient2',
    email='youssef@email.com',
    password='patient123',
    first_name='Youssef',
    last_name='Gharbi',
    role='PATIENT',
    phone='+216 25 333 444',
)
pat2 = PatientProfile.objects.create(
    user=pat2_user,
    medical_history='Mild skin sensitivity.',
    allergies='Penicillin',
    blood_type='O+',
)
print("✅ Patients created (patient1, patient2 / patient123)")

# --- Create Treatments ---
treatments_data = [
    {"name": "Botox Injection", "desc": "Reduce fine lines and wrinkles with precision Botox injections.", "cat": "BOTOX", "price": 350, "dur": 30, "sess": 1, "doc": doc1},
    {"name": "Dermal Filler", "desc": "Restore volume and enhance facial contours with premium fillers.", "cat": "FILLER", "price": 500, "dur": 45, "sess": 1, "doc": doc1},
    {"name": "Chemical Peel", "desc": "Exfoliate and rejuvenate skin with clinical-grade chemical peels.", "cat": "CHEMICAL_PEEL", "price": 200, "dur": 60, "sess": 4, "doc": doc3},
    {"name": "Laser Hair Removal", "desc": "Permanent hair removal with advanced laser technology.", "cat": "LASER", "price": 150, "dur": 45, "sess": 6, "doc": doc3},
    {"name": "Hydrafacial", "desc": "Deep cleansing hydrating facial for glowing skin.", "cat": "FACIAL", "price": 180, "dur": 60, "sess": 1, "doc": doc3},
    {"name": "PRP Hair Treatment", "desc": "Platelet-rich plasma therapy for hair restoration.", "cat": "HAIR", "price": 400, "dur": 60, "sess": 3, "doc": doc2},
    {"name": "Body Contouring", "desc": "Non-invasive body sculpting for a toned appearance.", "cat": "BODY", "price": 600, "dur": 90, "sess": 4, "doc": doc2},
    {"name": "Microneedling", "desc": "Stimulate collagen production for smoother skin.", "cat": "SKIN", "price": 250, "dur": 45, "sess": 3, "doc": doc1},
]

created_treatments = []
for t in treatments_data:
    tr = Treatment.objects.create(
        name=t['name'], description=t['desc'], category=t['cat'],
        price=t['price'], duration_minutes=t['dur'], sessions_count=t['sess'],
        clinic=t['doc'].clinic, doctor=t['doc'],
    )
    created_treatments.append(tr)
print("✅ Treatments created")

# --- Create Appointments ---
today = date.today()
appts = [
    Appointment.objects.create(
        patient=pat1, doctor=doc1, treatment=created_treatments[0],
        clinic=clinic1, date=today + timedelta(days=1), time=time(10, 0),
        status='APPROVED', notes='First Botox session',
    ),
    Appointment.objects.create(
        patient=pat2, doctor=doc3, treatment=created_treatments[2],
        clinic=clinic2, date=today + timedelta(days=2), time=time(14, 0),
        status='PENDING', notes='Chemical peel consultation',
    ),
    Appointment.objects.create(
        patient=pat1, doctor=doc2, treatment=created_treatments[5],
        clinic=clinic1, date=today - timedelta(days=5), time=time(11, 0),
        status='COMPLETED', notes='PRP session completed successfully',
    ),
]
print("✅ Appointments created")

# --- Create Invoice for completed appointment ---
Invoice.objects.create(
    appointment=appts[2],
    amount=400,
    tax=0,
    total=400,
    status='PAID',
)
print("✅ Invoice created")

# --- Create Reviews ---
Review.objects.create(
    patient=pat1, doctor=doc2, treatment=created_treatments[5],
    rating=5, comment='Excellent PRP treatment! Already seeing results after just one session.',
)
Review.objects.create(
    patient=pat2, doctor=doc3, treatment=created_treatments[2],
    rating=4, comment='Great chemical peel experience. Skin feels much smoother.',
)
print("✅ Reviews created")

# --- Create Inventory ---
inventory_data = [
    {"name": "Botox (Allergan)", "cat": "BOTOX", "qty": 50, "unit": "units", "min": 10, "price": 15, "clinic": clinic1},
    {"name": "Juvederm Filler", "cat": "FILLER", "qty": 20, "unit": "syringes", "min": 5, "price": 120, "clinic": clinic1},
    {"name": "Glycolic Acid 30%", "cat": "SKINCARE", "qty": 15, "unit": "bottles", "min": 3, "price": 45, "clinic": clinic2},
    {"name": "Disposable Needles", "cat": "CONSUMABLE", "qty": 200, "unit": "pieces", "min": 50, "price": 0.5, "clinic": clinic1},
    {"name": "Laser Tips", "cat": "LASER", "qty": 8, "unit": "pieces", "min": 3, "price": 200, "clinic": clinic2},
]

for item in inventory_data:
    Product.objects.create(
        name=item['name'], category=item['cat'], quantity=item['qty'],
        unit=item['unit'], min_stock_alert=item['min'],
        price_per_unit=item['price'], clinic=item['clinic'],
    )
print("✅ Inventory products created")

print("\n🎉 Seed complete! AesthetiCare is ready.")
print("=" * 50)
print("Login credentials:")
print("  Admin:   admin / admin123")
print("  Doctor:  dr.sarah / doctor123")
print("  Doctor:  dr.ahmed / doctor123")
print("  Doctor:  dr.leila / doctor123")
print("  Patient: patient1 / patient123")
print("  Patient: patient2 / patient123")
print("=" * 50)
