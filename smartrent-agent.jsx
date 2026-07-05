import { useState, useRef, useEffect } from "react";

const LISTINGS = [
  { id: 1, title: "Spacious 2BHK near Koramangala Metro", city: "Bangalore", locality: "Koramangala", rent: 22000, deposit: 66000, bhk: "2BHK", area_sqft: 1100, furnishing: "Semi-Furnished", floor: 3, total_floors: 5, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 1500, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup"], contact_name: "Ramesh Kumar", contact_phone: "9845012345", description: "Well-maintained 2BHK in prime Koramangala location. Close to schools and hospitals.", scam_flag: false, scam_reasons: [] },
  { id: 2, title: "Luxury 3BHK with pool in Banjara Hills", city: "Hyderabad", locality: "Banjara Hills", rent: 45000, deposit: 90000, bhk: "3BHK", area_sqft: 1800, furnishing: "Furnished", floor: 7, total_floors: 12, electricity_bill: "Tenant", water_bill: "Included", parking: "Car", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 3000, owner_type: "Owner", amenities: ["Swimming Pool", "Gym", "Lift", "Security", "Power Backup", "Club House"], contact_name: "Srinivas Reddy", contact_phone: "9866012345", description: "Premium 3BHK with world-class amenities in the heart of Banjara Hills.", scam_flag: false, scam_reasons: [] },
  { id: 3, title: "Affordable 1BHK in Wakad", city: "Pune", locality: "Wakad", rent: 12000, deposit: 24000, bhk: "1BHK", area_sqft: 550, furnishing: "Unfurnished", floor: 1, total_floors: 4, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Bike", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 500, owner_type: "Owner", amenities: ["Security"], contact_name: "Pramod Patil", contact_phone: "9823012345", description: "Simple and affordable 1BHK near IT hubs in Wakad. Good connectivity.", scam_flag: false, scam_reasons: [] },
  { id: 4, title: "3BHK Penthouse Sea View – Too Good To Be True", city: "Mumbai", locality: "Bandra", rent: 8000, deposit: 8000, bhk: "3BHK", area_sqft: 2200, furnishing: "Furnished", floor: 15, total_floors: 15, electricity_bill: "Owner", water_bill: "Owner", parking: "Both", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 0, owner_type: "Owner", amenities: ["Sea View", "Gym", "Pool", "Lift", "Power Backup"], contact_name: "Mr. Johnson (Abroad)", contact_phone: "9999999999", description: "Owner currently abroad. Send token advance via wire transfer to book. No inspection possible currently. Hurry limited time offer!", scam_flag: true, scam_reasons: ["Rent too low for location and size", "Owner claims to be abroad", "Requests wire transfer advance", "No inspection allowed", "Urgency pressure tactic"] },
  { id: 5, title: "2BHK in HSR Layout with Power Backup", city: "Bangalore", locality: "HSR Layout", rent: 25000, deposit: 75000, bhk: "2BHK", area_sqft: 1050, furnishing: "Semi-Furnished", floor: 2, total_floors: 4, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 2000, owner_type: "Broker", amenities: ["Power Backup", "Security", "Lift"], contact_name: "Anand Sharma (Broker)", contact_phone: "9845098765", description: "Neat 2BHK in HSR sector 2. Walking distance from HSR BDA complex and supermarkets.", scam_flag: false, scam_reasons: [] },
  { id: 6, title: "Studio Apartment near Hitech City", city: "Hyderabad", locality: "Hitech City", rent: 14000, deposit: 28000, bhk: "Studio", area_sqft: 420, furnishing: "Furnished", floor: 4, total_floors: 8, electricity_bill: "Tenant", water_bill: "Included", parking: "Bike", wifi_included: true, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 800, owner_type: "Owner", amenities: ["Lift", "Security", "Gym"], contact_name: "Kavitha Rao", contact_phone: "9866098765", description: "Compact furnished studio ideal for IT professionals. 5 min walk from Hitech City metro.", scam_flag: false, scam_reasons: [] },
  { id: 7, title: "Spacious 1BHK in Kothrud", city: "Pune", locality: "Kothrud", rent: 15000, deposit: 45000, bhk: "1BHK", area_sqft: 650, furnishing: "Semi-Furnished", floor: 2, total_floors: 5, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Any", maintenance_charges: 1000, owner_type: "Owner", amenities: ["Security", "Power Backup"], contact_name: "Suresh Joshi", contact_phone: "9823098765", description: "Bright and well-ventilated 1BHK in quiet residential area of Kothrud.", scam_flag: false, scam_reasons: [] },
  { id: 8, title: "4BHK Villa in Whitefield", city: "Bangalore", locality: "Whitefield", rent: 60000, deposit: 180000, bhk: "4BHK", area_sqft: 2800, furnishing: "Furnished", floor: 1, total_floors: 2, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Both", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Family", maintenance_charges: 5000, owner_type: "Owner", amenities: ["Garden", "Security", "Power Backup", "CCTV"], contact_name: "Deepak Nair", contact_phone: "9845076543", description: "Independent villa with private garden in serene Whitefield gated community.", scam_flag: false, scam_reasons: [] },
  { id: 9, title: "1BHK near Andheri Station", city: "Mumbai", locality: "Andheri West", rent: 28000, deposit: 56000, bhk: "1BHK", area_sqft: 480, furnishing: "Semi-Furnished", floor: 5, total_floors: 10, electricity_bill: "Tenant", water_bill: "Included", parking: "None", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 2000, owner_type: "Broker", amenities: ["Lift", "Security"], contact_name: "Mehta Properties", contact_phone: "9820012345", description: "Compact 1BHK 5 min walk from Andheri station. Ideal for working professionals.", scam_flag: false, scam_reasons: [] },
  { id: 10, title: "2BHK in Dwarka Sector 10", city: "Delhi", locality: "Dwarka", rent: 18000, deposit: 36000, bhk: "2BHK", area_sqft: 900, furnishing: "Unfurnished", floor: 3, total_floors: 6, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 1200, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup"], contact_name: "Rajesh Gupta", contact_phone: "9811012345", description: "Spacious 2BHK in DDA approved society. Close to Dwarka metro station.", scam_flag: false, scam_reasons: [] },
  { id: 11, title: "URGENT: 2BHK Giveaway – Owner Relocating", city: "Pune", locality: "Kalyani Nagar", rent: 5000, deposit: 5000, bhk: "2BHK", area_sqft: 1100, furnishing: "Furnished", floor: 4, total_floors: 6, electricity_bill: "Owner", water_bill: "Owner", parking: "Both", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 0, owner_type: "Owner", amenities: ["Gym", "Pool", "Lift", "Security"], contact_name: "Pastor Williams", contact_phone: "9800099999", description: "God fearing owner relocating abroad urgently. First month rent + deposit via online transfer to hold the flat. Keys will be couriered. Trust in God.", scam_flag: true, scam_reasons: ["Price far below market rate", "Owner claims to be abroad", "Requests advance without meeting", "Keys to be couriered (no physical inspection)", "Religious emotional manipulation", "Urgency pressure tactic"] },
  { id: 12, title: "3BHK in Kondapur near schools", city: "Hyderabad", locality: "Kondapur", rent: 28000, deposit: 56000, bhk: "3BHK", area_sqft: 1450, furnishing: "Semi-Furnished", floor: 2, total_floors: 4, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 2500, owner_type: "Owner", amenities: ["Power Backup", "Security", "Children Play Area"], contact_name: "Nagaraju Reddy", contact_phone: "9866076543", description: "Family-friendly 3BHK near reputed schools. Quiet society with good community.", scam_flag: false, scam_reasons: [] },
  { id: 13, title: "1BHK in Indiranagar", city: "Bangalore", locality: "Indiranagar", rent: 20000, deposit: 60000, bhk: "1BHK", area_sqft: 600, furnishing: "Furnished", floor: 1, total_floors: 3, electricity_bill: "Shared", water_bill: "Included", parking: "Bike", wifi_included: true, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 1000, owner_type: "Owner", amenities: ["Security", "CCTV"], contact_name: "Meera Pillai", contact_phone: "9845054321", description: "Cozy furnished 1BHK in the heart of Indiranagar. Walking distance from 100ft road cafes and metro.", scam_flag: false, scam_reasons: [] },
  { id: 14, title: "2BHK in Powai near Hiranandani", city: "Mumbai", locality: "Powai", rent: 38000, deposit: 76000, bhk: "2BHK", area_sqft: 950, furnishing: "Semi-Furnished", floor: 8, total_floors: 14, electricity_bill: "Tenant", water_bill: "Included", parking: "Car", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 3500, owner_type: "Owner", amenities: ["Lift", "Security", "Gym", "Power Backup"], contact_name: "Arjun Shah", contact_phone: "9820098765", description: "Modern 2BHK in Hiranandani estate society with great lake view.", scam_flag: false, scam_reasons: [] },
  { id: 15, title: "1BHK in Lajpat Nagar", city: "Delhi", locality: "Lajpat Nagar", rent: 16000, deposit: 32000, bhk: "1BHK", area_sqft: 520, furnishing: "Semi-Furnished", floor: 2, total_floors: 4, electricity_bill: "Tenant", water_bill: "Tenant", parking: "None", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 800, owner_type: "Owner", amenities: ["Security"], contact_name: "Sunita Sharma", contact_phone: "9811098765", description: "Decent 1BHK in South Delhi. Good market connectivity and metro access.", scam_flag: false, scam_reasons: [] },
  { id: 16, title: "2BHK in Aundh with Gym", city: "Pune", locality: "Aundh", rent: 20000, deposit: 40000, bhk: "2BHK", area_sqft: 980, furnishing: "Semi-Furnished", floor: 3, total_floors: 7, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 1500, owner_type: "Broker", amenities: ["Gym", "Lift", "Security", "Power Backup"], contact_name: "Ganesh Realtors", contact_phone: "9823076543", description: "Well-located 2BHK in Aundh near IT parks and Mumbai-Pune highway.", scam_flag: false, scam_reasons: [] },
  { id: 17, title: "3BHK in Jubilee Hills", city: "Hyderabad", locality: "Jubilee Hills", rent: 40000, deposit: 120000, bhk: "3BHK", area_sqft: 1700, furnishing: "Furnished", floor: 5, total_floors: 9, electricity_bill: "Tenant", water_bill: "Included", parking: "Car", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Family", maintenance_charges: 4000, owner_type: "Owner", amenities: ["Pool", "Gym", "Lift", "Security", "CCTV", "Power Backup"], contact_name: "Padma Lakshmi", contact_phone: "9866054321", description: "Premium furnished 3BHK in upscale Jubilee Hills. Close to film industry offices and malls.", scam_flag: false, scam_reasons: [] },
  { id: 18, title: "Studio near Electronic City", city: "Bangalore", locality: "Electronic City", rent: 9000, deposit: 18000, bhk: "Studio", area_sqft: 380, furnishing: "Furnished", floor: 3, total_floors: 5, electricity_bill: "Shared", water_bill: "Included", parking: "Bike", wifi_included: true, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 500, owner_type: "Owner", amenities: ["Security", "Lift"], contact_name: "Venkatesh B", contact_phone: "9845032109", description: "Budget studio perfect for IT freshers at Electronic City. Fully furnished with WiFi.", scam_flag: false, scam_reasons: [] },
  { id: 19, title: "2BHK in Malad West", city: "Mumbai", locality: "Malad West", rent: 30000, deposit: 60000, bhk: "2BHK", area_sqft: 780, furnishing: "Unfurnished", floor: 6, total_floors: 12, electricity_bill: "Tenant", water_bill: "Included", parking: "None", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 2200, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup"], contact_name: "Jayesh Patel", contact_phone: "9820054321", description: "Spacious unfurnished 2BHK near Malad west station. Great connectivity to western line.", scam_flag: false, scam_reasons: [] },
  { id: 20, title: "FREE RENT 6 Months – NRI Scheme", city: "Delhi", locality: "Connaught Place", rent: 1000, deposit: 100000, bhk: "2BHK", area_sqft: 1200, furnishing: "Furnished", floor: 10, total_floors: 10, electricity_bill: "Owner", water_bill: "Owner", parking: "Both", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 0, owner_type: "Owner", amenities: ["Everything Included"], contact_name: "NRI Returns (WhatsApp only)", contact_phone: "9800011111", description: "Pay refundable security deposit of 1 lakh. First 6 months rent FREE as special NRI scheme. WhatsApp only. No calls. Immediate booking required.", scam_flag: true, scam_reasons: ["Extremely high deposit vs absurdly low rent", "WhatsApp-only contact", "NRI scheme is fabricated", "No calls allowed", "Immediate booking pressure", "High deposit is the theft mechanism"] },
  { id: 21, title: "3BHK Independent House in Sadashivanagar", city: "Bangalore", locality: "Sadashivanagar", rent: 50000, deposit: 150000, bhk: "3BHK", area_sqft: 2000, furnishing: "Semi-Furnished", floor: 1, total_floors: 2, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Both", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Family", maintenance_charges: 3000, owner_type: "Owner", amenities: ["Garden", "Security", "CCTV"], contact_name: "Col. Murthy (Retd)", contact_phone: "9845065432", description: "Independent house in one of Bangalore's most sought-after areas. Quiet neighbourhood.", scam_flag: false, scam_reasons: [] },
  { id: 22, title: "1BHK near Hinjewadi IT Park", city: "Pune", locality: "Hinjewadi", rent: 13000, deposit: 26000, bhk: "1BHK", area_sqft: 580, furnishing: "Semi-Furnished", floor: 2, total_floors: 5, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 700, owner_type: "Owner", amenities: ["Security", "Power Backup"], contact_name: "Ashok Mane", contact_phone: "9823054321", description: "Affordable 1BHK close to Hinjewadi Phase 1. Ideal for IT professionals.", scam_flag: false, scam_reasons: [] },
  { id: 23, title: "2BHK in Gachibowli with Metro Access", city: "Hyderabad", locality: "Gachibowli", rent: 22000, deposit: 44000, bhk: "2BHK", area_sqft: 1050, furnishing: "Semi-Furnished", floor: 4, total_floors: 8, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 1800, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup", "Gym"], contact_name: "Anita Sharma", contact_phone: "9866032109", description: "Modern 2BHK in prime Gachibowli location, close to financial district and IKEA.", scam_flag: false, scam_reasons: [] },
  { id: 24, title: "3BHK in Rohini Sector 9", city: "Delhi", locality: "Rohini", rent: 22000, deposit: 44000, bhk: "3BHK", area_sqft: 1350, furnishing: "Unfurnished", floor: 4, total_floors: 8, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 1500, owner_type: "Owner", amenities: ["Lift", "Power Backup", "Security"], contact_name: "Ravi Verma", contact_phone: "9811065432", description: "Spacious 3BHK in well-connected Rohini. Close to metro and markets.", scam_flag: false, scam_reasons: [] },
  { id: 25, title: "1BHK in Prabhadevi", city: "Mumbai", locality: "Prabhadevi", rent: 32000, deposit: 96000, bhk: "1BHK", area_sqft: 430, furnishing: "Furnished", floor: 3, total_floors: 7, electricity_bill: "Tenant", water_bill: "Included", parking: "None", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 2500, owner_type: "Owner", amenities: ["Security", "Lift"], contact_name: "Varsha Kamat", contact_phone: "9820076543", description: "Central location 1BHK. Easy access to Dadar, Lower Parel and BKC by public transport.", scam_flag: false, scam_reasons: [] },
  { id: 26, title: "2BHK in Bellandur near Sarjapur", city: "Bangalore", locality: "Bellandur", rent: 23000, deposit: 69000, bhk: "2BHK", area_sqft: 1000, furnishing: "Semi-Furnished", floor: 5, total_floors: 9, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 2000, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup", "CCTV"], contact_name: "Priya Krishnan", contact_phone: "9845043210", description: "Well-maintained 2BHK close to major IT campuses on Sarjapur Road.", scam_flag: false, scam_reasons: [] },
  { id: 27, title: "Studio in Madhapur", city: "Hyderabad", locality: "Madhapur", rent: 12000, deposit: 24000, bhk: "Studio", area_sqft: 400, furnishing: "Furnished", floor: 6, total_floors: 10, electricity_bill: "Shared", water_bill: "Included", parking: "None", wifi_included: true, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 600, owner_type: "Owner", amenities: ["Lift", "Security"], contact_name: "Rajkumar Yadav", contact_phone: "9866043210", description: "Budget-friendly studio in Madhapur. Minutes from Cyber Towers.", scam_flag: false, scam_reasons: [] },
  { id: 28, title: "2BHK in Viman Nagar", city: "Pune", locality: "Viman Nagar", rent: 21000, deposit: 42000, bhk: "2BHK", area_sqft: 950, furnishing: "Furnished", floor: 4, total_floors: 6, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 1800, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup", "Gym"], contact_name: "Neha Kulkarni", contact_phone: "9823043210", description: "Premium 2BHK near airport and Kharadi IT zone. Modern amenities included.", scam_flag: false, scam_reasons: [] },
  { id: 29, title: "4BHK in Hauz Khas", city: "Delhi", locality: "Hauz Khas", rent: 55000, deposit: 110000, bhk: "4BHK", area_sqft: 2100, furnishing: "Furnished", floor: 2, total_floors: 3, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Both", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 4000, owner_type: "Owner", amenities: ["Terrace", "Security", "Power Backup", "CCTV"], contact_name: "Vikram Malhotra", contact_phone: "9811043210", description: "Upscale 4BHK with private terrace in vibrant Hauz Khas village area.", scam_flag: false, scam_reasons: [] },
  { id: 30, title: "3BHK in Thane West", city: "Mumbai", locality: "Thane West", rent: 28000, deposit: 56000, bhk: "3BHK", area_sqft: 1250, furnishing: "Semi-Furnished", floor: 7, total_floors: 15, electricity_bill: "Tenant", water_bill: "Included", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 2800, owner_type: "Owner", amenities: ["Lift", "Security", "Gym", "Children Play Area"], contact_name: "Hemant Desai", contact_phone: "9820032109", description: "Family-friendly 3BHK in Thane West. Good schools nearby and easy commute to Mumbai.", scam_flag: false, scam_reasons: [] },
  { id: 31, title: "Budget 1BHK in Marathahalli", city: "Bangalore", locality: "Marathahalli", rent: 11000, deposit: 22000, bhk: "1BHK", area_sqft: 480, furnishing: "Furnished", floor: 2, total_floors: 4, electricity_bill: "Shared", water_bill: "Included", parking: "Bike", wifi_included: true, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 500, owner_type: "Owner", amenities: ["Security", "CCTV"], contact_name: "Lakshmi Devi", contact_phone: "9845021098", description: "Budget 1BHK near Marathahalli bridge. Great for freshers and working bachelors.", scam_flag: false, scam_reasons: [] },
  { id: 32, title: "2BHK in Baner with Club House", city: "Pune", locality: "Baner", rent: 22000, deposit: 44000, bhk: "2BHK", area_sqft: 1020, furnishing: "Semi-Furnished", floor: 6, total_floors: 10, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 2000, owner_type: "Broker", amenities: ["Club House", "Gym", "Pool", "Lift", "Security"], contact_name: "Prime Realty Pune", contact_phone: "9823032109", description: "Well-planned 2BHK in gated society with premium amenities near Balewadi stadium.", scam_flag: false, scam_reasons: [] },
  { id: 33, title: "1BHK in Kondapur", city: "Hyderabad", locality: "Kondapur", rent: 13500, deposit: 27000, bhk: "1BHK", area_sqft: 600, furnishing: "Unfurnished", floor: 1, total_floors: 3, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Bachelor", maintenance_charges: 800, owner_type: "Owner", amenities: ["Security"], contact_name: "Subbareddy K", contact_phone: "9866021098", description: "Simple unfurnished 1BHK in Kondapur. Close to DLF Cyber City.", scam_flag: false, scam_reasons: [] },
  { id: 34, title: "2BHK in Saket near Select Citywalk", city: "Delhi", locality: "Saket", rent: 32000, deposit: 64000, bhk: "2BHK", area_sqft: 1000, furnishing: "Furnished", floor: 4, total_floors: 6, electricity_bill: "Tenant", water_bill: "Included", parking: "Car", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 2500, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup", "Gym"], contact_name: "Ritika Bhatia", contact_phone: "9811032109", description: "Modern 2BHK near Select Citywalk Mall and Saket metro. Fully furnished.", scam_flag: false, scam_reasons: [] },
  { id: 35, title: "2BHK in Navi Mumbai Kharghar", city: "Mumbai", locality: "Kharghar", rent: 20000, deposit: 40000, bhk: "2BHK", area_sqft: 1000, furnishing: "Semi-Furnished", floor: 3, total_floors: 7, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 1800, owner_type: "Owner", amenities: ["Lift", "Security", "Children Play Area"], contact_name: "Vinod Kamble", contact_phone: "9820021098", description: "Affordable 2BHK in peaceful Kharghar society. Good connectivity via Harbour line.", scam_flag: false, scam_reasons: [] },
  { id: 36, title: "3BHK in JP Nagar 6th Phase", city: "Bangalore", locality: "JP Nagar", rent: 28000, deposit: 84000, bhk: "3BHK", area_sqft: 1400, furnishing: "Semi-Furnished", floor: 3, total_floors: 5, electricity_bill: "Tenant", water_bill: "Owner", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 2500, owner_type: "Owner", amenities: ["Power Backup", "Security", "Lift"], contact_name: "Geetha Murthy", contact_phone: "9845010987", description: "Spacious 3BHK in well-developed JP Nagar. Close to malls, hospitals and NICE road.", scam_flag: false, scam_reasons: [] },
  { id: 37, title: "1BHK in Manikonda", city: "Hyderabad", locality: "Manikonda", rent: 11000, deposit: 22000, bhk: "1BHK", area_sqft: 550, furnishing: "Unfurnished", floor: 2, total_floors: 4, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Bike", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Bachelor", maintenance_charges: 600, owner_type: "Owner", amenities: ["Security"], contact_name: "Laxman Goud", contact_phone: "9866010987", description: "Budget 1BHK for bachelors near financial district. Very affordable for Hyderabad.", scam_flag: false, scam_reasons: [] },
  { id: 38, title: "2BHK in Shivaji Nagar Pune", city: "Pune", locality: "Shivaji Nagar", rent: 19000, deposit: 38000, bhk: "2BHK", area_sqft: 880, furnishing: "Semi-Furnished", floor: 1, total_floors: 4, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 1200, owner_type: "Owner", amenities: ["Security"], contact_name: "Satish Deshpande", contact_phone: "9823021098", description: "Centrally located 2BHK. Walking distance from FC Road and Pune University.", scam_flag: false, scam_reasons: [] },
  { id: 39, title: "3BHK in Janakpuri Delhi", city: "Delhi", locality: "Janakpuri", rent: 25000, deposit: 50000, bhk: "3BHK", area_sqft: 1400, furnishing: "Unfurnished", floor: 3, total_floors: 5, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Car", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Family", maintenance_charges: 1800, owner_type: "Owner", amenities: ["Security", "Power Backup"], contact_name: "Sanjay Aggarwal", contact_phone: "9811021098", description: "3BHK in DDA society in West Delhi. Well-maintained and green surroundings.", scam_flag: false, scam_reasons: [] },
  { id: 40, title: "2BHK in Goregaon East", city: "Mumbai", locality: "Goregaon East", rent: 32000, deposit: 64000, bhk: "2BHK", area_sqft: 850, furnishing: "Semi-Furnished", floor: 9, total_floors: 16, electricity_bill: "Tenant", water_bill: "Included", parking: "Car", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 2800, owner_type: "Owner", amenities: ["Lift", "Security", "Gym", "Power Backup", "Swimming Pool"], contact_name: "Amol Naik", contact_phone: "9820010987", description: "High-rise 2BHK with city views and premium amenities near Oberoi Springs.", scam_flag: false, scam_reasons: [] },
  { id: 41, title: "2BHK in Yelahanka New Town", city: "Bangalore", locality: "Yelahanka", rent: 16000, deposit: 32000, bhk: "2BHK", area_sqft: 900, furnishing: "Unfurnished", floor: 2, total_floors: 4, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Any", maintenance_charges: 1000, owner_type: "Owner", amenities: ["Security"], contact_name: "Basavaraj M", contact_phone: "9845010000", description: "Affordable 2BHK in developing Yelahanka near Kempegowda International Airport road.", scam_flag: false, scam_reasons: [] },
  { id: 42, title: "1BHK near KPHB Colony", city: "Hyderabad", locality: "KPHB", rent: 10000, deposit: 20000, bhk: "1BHK", area_sqft: 520, furnishing: "Semi-Furnished", floor: 3, total_floors: 5, electricity_bill: "Tenant", water_bill: "Owner", parking: "Bike", wifi_included: false, food_preference: "Veg Only", tenant_preference: "Bachelor", maintenance_charges: 500, owner_type: "Owner", amenities: ["Security"], contact_name: "Ramu Naidu", contact_phone: "9866010000", description: "Budget 1BHK in KPHB. Close to Kukatpally metro station.", scam_flag: false, scam_reasons: [] },
  { id: 43, title: "3BHK Duplex in Kalyani Nagar Pune", city: "Pune", locality: "Kalyani Nagar", rent: 38000, deposit: 114000, bhk: "3BHK", area_sqft: 1650, furnishing: "Furnished", floor: 3, total_floors: 4, electricity_bill: "Tenant", water_bill: "Owner", parking: "Both", wifi_included: true, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 3000, owner_type: "Owner", amenities: ["Terrace", "Gym", "Lift", "Security", "Power Backup"], contact_name: "Rahul Bhosale", contact_phone: "9823010000", description: "Luxurious 3BHK duplex in upscale Kalyani Nagar. Close to Aga Khan Palace.", scam_flag: false, scam_reasons: [] },
  { id: 44, title: "2BHK in Vasant Kunj Delhi", city: "Delhi", locality: "Vasant Kunj", rent: 28000, deposit: 56000, bhk: "2BHK", area_sqft: 1050, furnishing: "Semi-Furnished", floor: 5, total_floors: 8, electricity_bill: "Tenant", water_bill: "Tenant", parking: "Car", wifi_included: false, food_preference: "No Restriction", tenant_preference: "Any", maintenance_charges: 2000, owner_type: "Owner", amenities: ["Lift", "Security", "Power Backup", "CCTV"], contact_name: "Preeti Nanda", contact_phone: "9811010000", description: "Modern 2BHK near DLF Promenade mall. Green area with good infrastructure.", scam_flag: false, scam_reasons: [] },
  { id: 45, title: "1BHK in Kurla West near Station", city: "Mumbai", locality: "Kurla", rent: 22000, deposit: 44000, bhk: "1BHK", area_sqft: 400, furnishing: "Unfurnished", floor: 4, total_floors: 8, electricity_bill: "Tenant", water_bill: "Included", parking: "None", wifi_included: false, food_preference: "Non-Veg Allowed", tenant_preference: "Any", maintenance_charges: 1500, owner_type: "Owner", amenities: ["Lift", "Security"], contact_name: "Farhan Sheikh", contact_phone: "9820000123", description: "Compact 1BHK in central Mumbai near Kurla station. Easy access to BKC.", scam_flag: false, scam_reasons: [] }
];

const SUGGESTIONS = [
  "Find 2BHK under ₹20,000 in Bangalore with car parking",
  "Show veg-friendly flats in Pune under ₹15k",
  "Which listings might be scams? Check all",
  "Compare top 3 cheapest 2BHKs across all cities",
  "Find furnished studio apartments with WiFi included",
  "Show family-friendly 3BHKs where owner pays electricity",
  "Draft a negotiation message for listing #1",
  "Find bachelor-friendly flats in Hyderabad under ₹12k"
];

export default function SmartRentAgent() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm SmartRent AI — your intelligent rental house hunting agent.\n\nI have **45 real listings** across Bangalore, Hyderabad, Pune, Mumbai, and Delhi. I can help you:\n\n• **Search & filter** listings (rent, BHK, city, parking, WiFi, veg/non-veg, furnishing)\n• **Detect scams** — I'll flag suspicious listings before you lose money\n• **Compare** shortlisted properties side by side\n• **Draft negotiation messages** to landlords\n• **Analyze costs** including electricity, water, maintenance\n\nTell me what you're looking for!", type: "text" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [shortlist, setShortlist] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const formatListings = (listings) => listings.map(l => `ID:${l.id}|${l.title}|${l.city},${l.locality}|₹${l.rent.toLocaleString()}/mo|Deposit:₹${l.deposit.toLocaleString()}|${l.bhk}|${l.area_sqft}sqft|${l.furnishing}|Elec:${l.electricity_bill}|Water:${l.water_bill}|Park:${l.parking}|WiFi:${l.wifi_included?"Yes":"No"}|Food:${l.food_preference}|Tenant:${l.tenant_preference}|Maint:₹${l.maintenance_charges}|Owner:${l.owner_type}|Amenities:${l.amenities.join(",")}|Contact:${l.contact_name}(${l.contact_phone})|Desc:${l.description}|SCAM:${l.scam_flag}|ScamReasons:${l.scam_reasons.join(";")||"none"}`).join("\n");

  const callClaude = async (userMessage) => {
    const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";

    const systemPrompt = `You are SmartRent AI, an intelligent rental house hunting agent for India. You have access to a dataset of 45 rental listings across Indian cities.

DATASET (45 listings):
${formatListings(LISTINGS)}

YOUR CAPABILITIES:
1. SEARCH & FILTER: Find listings matching user criteria (rent range, BHK type, city, locality, parking, WiFi, food preference, furnishing, tenant type, electricity/water bill payer)
2. SCAM DETECTION: Flag listings with SCAM:true and explain red flags clearly. Common scams: rent too low for area, owner abroad + wire transfer, no inspection allowed, urgency pressure, high deposit vs low rent
3. COMPARISON: Compare multiple listings on cost, amenities, location value
4. COST ANALYSIS: Calculate total monthly cost = rent + maintenance + (electricity if tenant pays, estimate ₹800-2000) + (water if tenant pays, estimate ₹200-500)
5. NEGOTIATION: Draft professional messages to landlords/brokers
6. RECOMMENDATIONS: Rank listings by value for money (area per rupee, amenities, scam-free)

RESPONSE FORMAT:
- Be conversational but precise
- When showing listings, format them clearly with key details
- Always flag scam listings with ⚠️ SCAM ALERT prominently
- For comparisons, use a clear structured format
- For negotiations, draft a complete ready-to-send message
- Always mention total monthly cost (rent + maintenance)
- If user mentions shortlisting, tell them to click the bookmark icon on the listing card

IMPORTANT:
- Always mention scam status when showing listings
- Be specific with numbers (exact rent, deposit, sqft)
- Suggest the most value-for-money options
- Consider Indian rental market context (broker fees, typical deposits = 2-3x rent)`;

    const history = messages.filter(m => m.type === "text").slice(-6).map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [
            ...history,
            { role: "user", parts: [{ text: userMessage }] }
          ],
          generationConfig: { maxOutputTokens: 1000, temperature: 0.7 }
        })
      }
    );
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't process that request.";
  };

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userText, type: "text" }]);
    setLoading(true);
    try {
      const reply = await callClaude(userText);
      setMessages(prev => [...prev, { role: "assistant", content: reply, type: "text" }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Something went wrong. Please try again.", type: "text" }]);
    }
    setLoading(false);
  };

  const toggleShortlist = (listing) => {
    setShortlist(prev => prev.find(l => l.id === listing.id) ? prev.filter(l => l.id !== listing.id) : [...prev, listing]);
  };

  const cityColor = { Bangalore: "#4A90D9", Hyderabad: "#7B68EE", Pune: "#E8834E", Mumbai: "#E84E4E", Delhi: "#4EAE78" };

  const formatMsg = (text) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('• ') || line.startsWith('- ')) return <div key={i} style={{ paddingLeft: 12, marginBottom: 2 }}>{line}</div>;
      if (line.startsWith('**') && line.endsWith('**')) return <div key={i} style={{ fontWeight: 500, marginTop: 8, marginBottom: 4 }}>{line.slice(2, -2)}</div>;
      const parts = line.split(/(\*\*[^*]+\*\*|⚠️[^\n]*)/g);
      return <div key={i} style={{ marginBottom: line === '' ? 6 : 2 }}>{parts.map((p, j) => p.startsWith('**') && p.endsWith('**') ? <strong key={j}>{p.slice(2,-2)}</strong> : p.startsWith('⚠️') ? <span key={j} style={{ color: 'var(--text-danger)', fontWeight: 500 }}>{p}</span> : p)}</div>;
    });
  };

  return (
    <div style={{ fontFamily: 'var(--font-sans)', minHeight: 600, display: 'flex', flexDirection: 'column' }}>
      <h2 className="sr-only">SmartRent AI — Rental House Hunting Agent</h2>

      {/* Header */}
      <div style={{ padding: '1rem 1.25rem 0', borderBottom: '0.5px solid var(--border)', marginBottom: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="ti ti-building" style={{ fontSize: 18, color: 'var(--text-accent)' }} aria-hidden="true"></i>
          </div>
          <div>
            <div style={{ fontWeight: 500, fontSize: 15 }}>SmartRent AI</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>45 listings · Bangalore · Hyderabad · Pune · Mumbai · Delhi</div>
          </div>
          {shortlist.length > 0 && (
            <div style={{ marginLeft: 'auto', background: 'var(--bg-accent)', color: 'var(--text-accent)', borderRadius: 20, padding: '2px 10px', fontSize: 12, fontWeight: 500 }}>
              {shortlist.length} shortlisted
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 0 }}>
          {["chat", "listings", "shortlist"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '6px 14px', fontSize: 13, background: 'none', border: 'none', borderBottom: activeTab === tab ? '2px solid var(--border-accent)' : '2px solid transparent', color: activeTab === tab ? 'var(--text-accent)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: activeTab === tab ? 500 : 400, textTransform: 'capitalize' }}>
              {tab} {tab === 'shortlist' && shortlist.length > 0 ? `(${shortlist.length})` : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Tab */}
      {activeTab === "chat" && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 360 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '85%', padding: '10px 14px', borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px', background: msg.role === 'user' ? 'var(--bg-accent)' : 'var(--surface-1)', border: '0.5px solid var(--border)', fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)' }}>
                  {formatMsg(msg.content)}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{ padding: '10px 14px', borderRadius: '12px 12px 12px 2px', background: 'var(--surface-1)', border: '0.5px solid var(--border)', fontSize: 14, color: 'var(--text-muted)' }}>
                  Searching listings…
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          <div style={{ padding: '0 1.25rem 8px', display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {SUGGESTIONS.slice(0, 4).map((s, i) => (
              <button key={i} onClick={() => sendMessage(s)} style={{ whiteSpace: 'nowrap', padding: '4px 10px', fontSize: 12, borderRadius: 20, border: '0.5px solid var(--border-strong)', background: 'var(--surface-1)', color: 'var(--text-secondary)', cursor: 'pointer', flexShrink: 0 }}>
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '8px 1.25rem 1rem', display: 'flex', gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Ask anything — 'find veg 2BHK under ₹20k in Bangalore'" style={{ flex: 1, padding: '8px 12px', fontSize: 14, borderRadius: 'var(--radius)', border: '0.5px solid var(--border-strong)', background: 'var(--surface-2)', color: 'var(--text-primary)' }} />
            <button onClick={() => sendMessage()} disabled={loading || !input.trim()} style={{ padding: '8px 16px', borderRadius: 'var(--radius)', border: '0.5px solid var(--border-strong)', background: 'var(--bg-accent)', color: 'var(--text-accent)', fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
              Send ↗
            </button>
          </div>
        </div>
      )}

      {/* Listings Tab */}
      {activeTab === "listings" && (
        <div style={{ overflowY: 'auto', maxHeight: 480, padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {LISTINGS.map(l => (
            <div key={l.id} style={{ background: 'var(--surface-1)', border: l.scam_flag ? '0.5px solid var(--border-danger)' : '0.5px solid var(--border)', borderRadius: 12, padding: '12px 14px', position: 'relative' }}>
              {l.scam_flag && <div style={{ background: 'var(--bg-danger)', color: 'var(--text-danger)', fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 20, display: 'inline-block', marginBottom: 6 }}>⚠️ Suspected Scam</div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 4 }}>#{l.id} {l.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
                    <span style={{ background: cityColor[l.city] + '22', color: cityColor[l.city], padding: '1px 6px', borderRadius: 10, marginRight: 6, fontSize: 11 }}>{l.city}</span>
                    {l.locality} · {l.bhk} · {l.area_sqft} sqft · {l.furnishing}
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 13 }}>
                    <span style={{ fontWeight: 500 }}>₹{l.rent.toLocaleString()}/mo</span>
                    <span style={{ color: 'var(--text-muted)' }}>Deposit ₹{l.deposit.toLocaleString()}</span>
                  </div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {[
                      `Elec: ${l.electricity_bill}`,
                      `Water: ${l.water_bill}`,
                      `Park: ${l.parking}`,
                      l.wifi_included ? 'WiFi ✓' : null,
                      l.food_preference !== 'No Restriction' ? l.food_preference : null,
                    ].filter(Boolean).map((tag, i) => (
                      <span key={i} style={{ fontSize: 11, padding: '1px 7px', borderRadius: 10, background: 'var(--surface-0)', border: '0.5px solid var(--border)', color: 'var(--text-secondary)' }}>{tag}</span>
                    ))}
                  </div>
                </div>
                <button onClick={() => toggleShortlist(l)} title={shortlist.find(s => s.id === l.id) ? "Remove from shortlist" : "Add to shortlist"} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, marginLeft: 8 }}>
                  <i className={`ti ti-bookmark${shortlist.find(s => s.id === l.id) ? '-filled' : ''}`} style={{ fontSize: 18, color: shortlist.find(s => s.id === l.id) ? 'var(--text-accent)' : 'var(--text-muted)' }} aria-hidden="true"></i>
                </button>
              </div>
              {l.scam_flag && (
                <div style={{ marginTop: 8, padding: '6px 10px', background: 'var(--bg-danger)', borderRadius: 6 }}>
                  <div style={{ fontSize: 11, color: 'var(--text-danger)', fontWeight: 500, marginBottom: 3 }}>Red flags:</div>
                  {l.scam_reasons.map((r, i) => <div key={i} style={{ fontSize: 11, color: 'var(--text-danger)' }}>• {r}</div>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Shortlist Tab */}
      {activeTab === "shortlist" && (
        <div style={{ overflowY: 'auto', maxHeight: 480, padding: '1rem 1.25rem' }}>
          {shortlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <i className="ti ti-bookmark" style={{ fontSize: 32, display: 'block', marginBottom: 12 }} aria-hidden="true"></i>
              <div style={{ fontSize: 15, marginBottom: 6 }}>No listings shortlisted yet</div>
              <div style={{ fontSize: 13 }}>Click the bookmark icon on any listing to save it here</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{shortlist.length} listings saved</div>
                <button onClick={() => { const titles = shortlist.map(l => `#${l.id} ${l.title} (₹${l.rent.toLocaleString()})`).join(', '); sendMessage(`Compare these shortlisted properties: ${titles}`); setActiveTab('chat'); }} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 'var(--radius)', border: '0.5px solid var(--border-strong)', background: 'none', color: 'var(--text-accent)', cursor: 'pointer' }}>
                  Compare all ↗
                </button>
              </div>
              {shortlist.map(l => (
                <div key={l.id} style={{ background: 'var(--surface-1)', border: '0.5px solid var(--border)', borderRadius: 12, padding: '12px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>#{l.id} {l.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{l.city}, {l.locality} · {l.bhk} · ₹{l.rent.toLocaleString()}/mo</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Contact: {l.contact_name} · {l.contact_phone}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => { sendMessage(`Draft a negotiation message for listing #${l.id} - ${l.title} at ₹${l.rent.toLocaleString()}/month in ${l.locality}, ${l.city}`); setActiveTab('chat'); }} style={{ fontSize: 11, padding: '4px 8px', borderRadius: 'var(--radius)', border: '0.5px solid var(--border)', background: 'var(--surface-0)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                        Draft message ↗
                      </button>
                      <button onClick={() => toggleShortlist(l)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                        <i className="ti ti-x" style={{ fontSize: 14, color: 'var(--text-muted)' }} aria-hidden="true"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
