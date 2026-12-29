.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic setupIfNeeded$default(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;Landroid/widget/TextView;Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x8

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    sget-object p4, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;->setupIfNeeded(Landroid/widget/TextView;Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private final tearDown(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;)Ljava/lang/Void;
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->stop()V

    .line 4
    .line 5
    .line 6
    :cond_0
    const/4 p0, 0x0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final setupIfNeeded(Landroid/widget/TextView;Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    instance-of v0, p2, Landroid/text/Spanned;

    .line 11
    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    invoke-direct {p0, p3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;->tearDown(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;)Ljava/lang/Void;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    move-object v0, p2

    .line 22
    check-cast v0, Landroid/text/Spanned;

    .line 23
    .line 24
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 25
    .line 26
    .line 27
    move-result p2

    .line 28
    const-class v1, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 29
    .line 30
    const/4 v2, 0x0

    .line 31
    invoke-interface {v0, v2, p2, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    check-cast p2, [Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 36
    .line 37
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    array-length v0, p2

    .line 41
    if-nez v0, :cond_1

    .line 42
    .line 43
    invoke-direct {p0, p3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;->tearDown(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;)Ljava/lang/Void;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 48
    .line 49
    return-object p0

    .line 50
    :cond_1
    if-nez p3, :cond_2

    .line 51
    .line 52
    new-instance p3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 53
    .line 54
    invoke-direct {p3, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;-><init>(Landroid/widget/TextView;)V

    .line 55
    .line 56
    .line 57
    :cond_2
    invoke-virtual {p3, p4}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p3, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->registerSpans([Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;)V

    .line 61
    .line 62
    .line 63
    return-object p3
.end method
