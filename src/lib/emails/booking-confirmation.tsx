/**
 * Email template for booking confirmation
 */

interface BookingConfirmationEmailProps {
  firstName: string;
  lastName: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  numberOfGuests: number;
  location: string;
  bookingId: string;
  amountPaid: number;
}

export function BookingConfirmationEmail({
  firstName,
  lastName,
  eventTitle,
  eventDate,
  eventTime,
  numberOfGuests,
  location,
  bookingId,
  amountPaid,
}: BookingConfirmationEmailProps) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmation de réservation - Cave Marli</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #8B1538 0%, #6B0F2A 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">Cave Marli</h1>
              <p style="margin: 10px 0 0; color: #f5e6d3; font-size: 16px;">Votre réservation est confirmée !</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; font-size: 16px; color: #333333;">
                Bonjour ${firstName} ${lastName},
              </p>

              <p style="margin: 0 0 30px; font-size: 16px; color: #333333; line-height: 1.6;">
                Nous avons le plaisir de confirmer votre réservation pour <strong>${eventTitle}</strong>.
              </p>

              <!-- Event Details Box -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #faf7f2; border-radius: 8px; overflow: hidden; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 25px;">
                    <h2 style="margin: 0 0 20px; font-size: 20px; color: #8B1538;">Détails de votre réservation</h2>

                    <table role="presentation" style="width: 100%; border-collapse: collapse;">
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #666666;">📅 Date :</td>
                        <td style="padding: 8px 0; font-size: 14px; color: #333333; font-weight: bold; text-align: right;">${eventDate}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #666666;">🕐 Horaire :</td>
                        <td style="padding: 8px 0; font-size: 14px; color: #333333; font-weight: bold; text-align: right;">${eventTime}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #666666;">📍 Lieu :</td>
                        <td style="padding: 8px 0; font-size: 14px; color: #333333; font-weight: bold; text-align: right;">${location}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #666666;">👥 Nombre de places :</td>
                        <td style="padding: 8px 0; font-size: 14px; color: #333333; font-weight: bold; text-align: right;">${numberOfGuests}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; border-top: 1px solid #e0d5c7; font-size: 14px; color: #666666;">💰 Montant payé :</td>
                        <td style="padding: 8px 0; border-top: 1px solid #e0d5c7; font-size: 16px; color: #d4af37; font-weight: bold; text-align: right;">${amountPaid.toFixed(2)} €</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Booking Reference -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #fff8e6; border-left: 4px solid #d4af37; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 15px;">
                    <p style="margin: 0; font-size: 14px; color: #666666;">
                      <strong>Numéro de réservation :</strong> <span style="color: #333333; font-family: monospace;">${bookingId}</span>
                    </p>
                  </td>
                </tr>
              </table>

              <!-- What's Included -->
              <h3 style="margin: 0 0 15px; font-size: 18px; color: #333333;">Ce qui est inclus</h3>
              <ul style="margin: 0 0 30px; padding-left: 20px; color: #666666; line-height: 1.8;">
                <li>5 dégustations commentées</li>
                <li>Assiette charcuterie & fromage</li>
                <li>Livret de production</li>
                <li>Remise de 10% le soir même</li>
              </ul>

              <!-- Important Info -->
              <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #fff0f0; border-left: 4px solid #8B1538; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 15px;">
                    <p style="margin: 0 0 10px; font-size: 14px; color: #8B1538; font-weight: bold;">
                      ⚠️ Informations importantes
                    </p>
                    <p style="margin: 0; font-size: 13px; color: #666666; line-height: 1.6;">
                      • Merci d'arriver 10 minutes avant le début de la dégustation<br>
                      • En cas d'empêchement, prévenez-nous au moins 72h à l'avance<br>
                      • Présentez ce numéro de réservation à votre arrivée
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 20px; font-size: 16px; color: #333333; line-height: 1.6;">
                Nous avons hâte de vous accueillir pour cette dégustation exceptionnelle !
              </p>

              <p style="margin: 0; font-size: 14px; color: #666666;">
                Cordialement,<br>
                <strong style="color: #8B1538;">L'équipe Cave Marli</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f5f5f5; padding: 30px; text-align: center;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #8B1538; font-weight: bold;">Cave Marli</p>
              <p style="margin: 0 0 5px; font-size: 13px; color: #666666;">
                108 Avenue Jean GUITON, 17000 La Rochelle
              </p>
              <p style="margin: 0 0 15px; font-size: 13px; color: #666666;">
                📞 05 46 45 38 68 • 📧 20@cavemarli.com
              </p>
              <p style="margin: 0; font-size: 12px; color: #999999;">
                L'abus d'alcool est dangereux pour la santé, à consommer avec modération
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
