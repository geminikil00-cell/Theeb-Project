import psycopg2

def run():
    try:
        print("Connecting to Supabase Database using keyword arguments...")
        conn = psycopg2.connect(
            host="db.qedkrrsjuwmhbvqdlrgb.supabase.co",
            database="postgres",
            user="postgres",
            password="Moatasem@2025@",
            port=5432
        )
        cursor = conn.cursor()
        
        # 1. Check existing constraints
        print("Checking existing constraints...")
        cursor.execute("""
            SELECT conname 
            FROM pg_constraint 
            WHERE conname IN ('chk_months_positive', 'chk_months_nonnegative');
        """)
        constraints = cursor.fetchall()
        print("Current constraints found:", constraints)
        
        # 2. Drop the positive constraint and add nonnegative constraint
        print("Dropping chk_months_positive constraint and adding chk_months_nonnegative...")
        cursor.execute("ALTER TABLE public.membership_types DROP CONSTRAINT IF EXISTS chk_months_positive;")
        cursor.execute("ALTER TABLE public.membership_types ADD CONSTRAINT chk_months_nonnegative CHECK (months >= 0);")
        
        conn.commit()
        print("Constraint updated successfully!")
        
        # Verify the new constraint
        cursor.execute("""
            SELECT conname, pg_get_constraintdef(oid)
            FROM pg_constraint 
            WHERE conname = 'chk_months_nonnegative';
        """)
        result = cursor.fetchall()
        print("Verification result:", result)
        
        cursor.close()
        conn.close()
    except Exception as e:
        print("Error details:", str(e))

if __name__ == '__main__':
    run()
