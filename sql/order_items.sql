--3. Maverick Teves create order items table - YOUR ACTIVITY
CREATE TABLE public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID NOT NULL 
    REFERENCES public.orders(id)
    ON DELETE CASCADE,

    item_id UUID NOT NULL
    REFERENCES public.items(id)
    ON DELETE CASCADE,

    quantity INTEGER NOT NULL DEFAULT 1
    CHECK (quantity > 0),

    unit_price NUMERIC(10, 2) NOT NULL
    CHECK (unit_price >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);