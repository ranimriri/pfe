from django.db import models


class Invoice(models.Model):
    """Invoice generated for an appointment."""
    
    class Status(models.TextChoices):
        UNPAID = 'UNPAID', 'Unpaid'
        PAID = 'PAID', 'Paid'
        REFUNDED = 'REFUNDED', 'Refunded'
    
    appointment = models.OneToOneField(
        'appointments.Appointment', on_delete=models.CASCADE, related_name='invoice'
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    tax = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.UNPAID)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    paid_at = models.DateTimeField(blank=True, null=True)
    
    def __str__(self):
        return f"Invoice #{self.pk} — {self.total} DT ({self.status})"
    
    def save(self, *args, **kwargs):
        if not self.total:
            self.total = self.amount + self.tax
        super().save(*args, **kwargs)
