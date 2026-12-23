---
title: "Regulus Chart Astrology Privacy Policy"
description: "Privacy policy for the Regulus Chart Astrology app."
permalink: /en/privacy-regulus-chart/
layout: single
---

This privacy policy applies to the Regulus Chart Astrology app (hereby referred to as "Application") for mobile devices that was created by Eyeregulus (hereby referred to as "Service Provider"). This service is intended for use "AS IS".

## Summary

- **The information you enter about your clients is stored on your device.** Names, gender, birth dates, birth times, birth cities, and session notes are stored in the Application's private storage on your device, and are not sent to the Service Provider unless you sign in.
- **Optional account sync:** if you choose to sign in with Google or Apple, your charts, folders, favorites, and session notes are stored in your account (Google Cloud Firestore) so they can be synced across your devices. You can use the Application without signing in, and you can delete your account at any time.
- To improve, the Application collects **usage statistics** (which screens and features are used) and **chart statistics** (for example, how signs, houses, and aspects are distributed). The statistics do not contain names, birth dates, or birth times.
- There is **no advertising**, and we do not sell or share data with advertisers or data brokers.

## Information Stored on Your Device

The following is stored in the Application's private storage on your device:

- Client names and gender
- Birth dates, birth times, birth cities, and the city a person lives in now, if you set one
- Coordinates and time zones of those cities
- Session notes you write and their dates
- Folders, favorites, and your app settings

This information is used to calculate and display astrology charts. All astronomical calculation is performed on-device using SWISS EPHEMERIS data included in the Application, with no network access.

**Your own backups:** on Android, if Google backup is turned on on your phone, this information may be backed up to your own Google Account and moved along when you change phones. In the iOS version, the chart list is also kept in your own iCloud. The Service Provider cannot see these backups.

The Application does not access your device's location, contacts, photos, camera, microphone, or phone number. Cities are chosen from a list built into the Application; they are not obtained from GPS or any location service. When you import a chart file (.SFcht), the Application reads only the file you pick.

## Optional Account Sync

Signing in is optional. If you sign in with Google or Apple:

- **Account information:** your email address, display name, profile photo (if any), and a user ID provided by Firebase Authentication (Google LLC).
- **Synced data:** your charts (names, gender, birth dates, birth times, birth cities and current cities, coordinates, time zones), folders, favorites, and session notes are stored in Google Cloud Firestore (Google LLC). In the Application, only your signed-in account can read or write this data. The data is encrypted in transit and at rest by Google.
- This data is used **only** to sync your charts between your devices. It is not used for analytics or advertising and is not shared with anyone else. As the administrator of the database, the Service Provider can technically access this data, but does not use it for any other purpose.
- Before your existing on-device charts are added to your account, the Application asks for your confirmation.

**Deleting your account:** open the **Profile** tab and tap **Delete account**. Your account and all synced data are deleted immediately; charts on the device itself remain until you delete them or uninstall the Application. You can also request deletion without the app: https://eyeregulus.dev/en/delete-account-regulus-chart/

## Information We Collect

To understand how the Application is used and to decide what to improve, the Application collects the following through **Google Firebase Analytics**. The iOS version currently has neither these statistics nor sign-in.

**1. Usage statistics**

- Which screens are opened, which features are used and how often, session length, and in-app purchase events
- When you add a chart: the number of letters in the name, the country of birth, and whether a birth time was entered
- The name of the city you chose yourself as the location in **Settings** (your own city)
- The range that the length of a session note, and the number of saved charts and folders, falls into
- House system, aspect, language, and display settings
- Information that Firebase Analytics collects automatically: a randomly generated app instance identifier for each installation, the advertising identifier, device model, operating system and app version, and approximate region estimated from the IP address

**2. Chart statistics**

To understand what kinds of charts our users work with in aggregate, the following properties are collected once for each person's chart you save:

- The zodiac **sign** of each planet and point (a 30-degree range, never the exact degree)
- The **house** (1–12) a planet falls in, and whether it is **retrograde**
- Element and modality balance, yin/yang balance, and chart shape
- Which major aspects occur between which planets, and an approximate orb range
- Whether a birth time was entered

When no birth time is entered, house positions and the sign of the Ascendant are not transmitted. Event charts and the sample charts included in the Application are left out of these statistics.

**What is not sent:** names, gender, birth dates, birth times, birth cities, coordinates, the content of session notes, and the exact degrees of planets are not sent as statistics. However, combining all the signs, houses, and aspects of one chart can narrow down the time of birth to some extent. The Service Provider uses these statistics only to see overall distributions, not to find out whose chart it is.

## Third Party Access

The following receive information from the Application:

- **Google Firebase Analytics (Google LLC):** the statistics described above. The app instance identifier is used to count statistics consistently and is reset if you uninstall the Application. The advertising identifier is collected under Firebase Analytics' default settings, but the Application has no ads and the Service Provider does not use it for advertising. https://policies.google.com/privacy
- **Firebase Authentication and Cloud Firestore (Google LLC):** only if you sign in, they store the account information and synced data described in "Optional Account Sync".
- **RevenueCat (RevenueCat, Inc.):** to verify the one-time in-app purchase that unlocks Pro features and keep it unlocked across reinstalls, it receives a user identifier, purchase and receipt information from the app store, and the country estimated from the IP address. The user identifier is randomly generated; if you sign in, it is the user ID of your account. It does not receive your name, birth information, or any client information you have entered. https://www.revenuecat.com/privacy
- **Shorebird:** to download small fixes for the Application, it receives the app ID and version, patch number, operating system and CPU type, and a randomly generated identifier for each installation. https://shorebird.dev/privacy/
- **Google Play and the Apple App Store:** they process payments and refunds themselves, and are also used to check whether there is a new version. The Service Provider does not receive payment details such as card numbers.

No other third-party service receives data from the Application. Google, Apple, and RevenueCat are based in the United States, and information may be processed outside your country.

## Your Choices

- You can stop all statistics collection by uninstalling the Application.
- You can delete information stored on your device at any time by deleting the corresponding entry inside the Application, or by uninstalling the Application.
- Because the statistics do not contain your name or account, it is difficult to find and delete the statistics of a particular user after collection.
- To ask for purchase records to be deleted, or for any other request, write to eyeregulus@gmail.com.

## Data Retention Policy

Information you enter remains on your device until you delete the corresponding entry inside the Application or uninstall the Application. If you sign in, synced data is kept in your account until you delete it in the Application or delete your account; deleting your account removes it immediately. Purchase records are kept by the app stores and RevenueCat, and remain after your account is deleted.

Statistics are retained by Google Firebase Analytics according to the retention period configured for the project, after which they are deleted or retained only in aggregated form. If you have questions about data handling, you can contact the Service Provider at eyeregulus@gmail.com.

## Children

The Application does not address anyone under the age of 13 and does not knowingly collect personally identifiable information from children under 13 years of age. The statistics described above are not used to identify any individual. If you are a parent or guardian and have questions, please contact the Service Provider at eyeregulus@gmail.com.

## Security

If you do not sign in, the confidentiality of the information you enter depends on the security of your device. The Service Provider recommends that you protect your device with a screen lock or equivalent measure.

If you are a practitioner who enters information about clients, please note that you are responsible for handling your clients' information appropriately under the laws that apply to you.

## Changes

This Privacy Policy may be updated from time to time for any reason. The Service Provider will notify you of any changes to the Privacy Policy by updating this page with the new Privacy Policy. You are advised to consult this Privacy Policy regularly for any changes, as continued use is deemed approval of all changes.

This privacy policy is effective as of 2026-12-24.

## Your Consent

By using the Application, you are consenting to the processing of your information as set forth in this Privacy Policy now and as amended by us.

## Contact Us

If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at eyeregulus@gmail.com.
