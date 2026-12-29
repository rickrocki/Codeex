.class final Lcom/swmansion/enriched/markdown/utils/text/view/NoCopySpannableFactory;
.super Landroid/text/Spannable$Factory;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/view/NoCopySpannableFactory;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/view/NoCopySpannableFactory;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/NoCopySpannableFactory;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/NoCopySpannableFactory;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/view/NoCopySpannableFactory;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/Spannable$Factory;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public newSpannable(Ljava/lang/CharSequence;)Landroid/text/Spannable;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of p0, p1, Landroid/text/SpannableStringBuilder;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/text/view/InsertionOrderedSpannable;

    .line 9
    .line 10
    check-cast p1, Landroid/text/SpannableStringBuilder;

    .line 11
    .line 12
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/InsertionOrderedSpannable;-><init>(Landroid/text/SpannableStringBuilder;)V

    .line 13
    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    instance-of p0, p1, Landroid/text/Spannable;

    .line 17
    .line 18
    if-eqz p0, :cond_1

    .line 19
    .line 20
    check-cast p1, Landroid/text/Spannable;

    .line 21
    .line 22
    return-object p1

    .line 23
    :cond_1
    new-instance p0, Landroid/text/SpannableString;

    .line 24
    .line 25
    invoke-direct {p0, p1}, Landroid/text/SpannableString;-><init>(Ljava/lang/CharSequence;)V

    .line 26
    .line 27
    .line 28
    return-object p0
.end method
