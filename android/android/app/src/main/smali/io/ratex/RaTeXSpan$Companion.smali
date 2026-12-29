.class public final Lio/ratex/RaTeXSpan$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/RaTeXSpan;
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
    invoke-direct {p0}, Lio/ratex/RaTeXSpan$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic create$default(Lio/ratex/RaTeXSpan$Companion;Landroid/content/Context;Ljava/lang/String;FIZLq60;ILjava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    and-int/lit8 p8, p7, 0x8

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    const/high16 p4, -0x1000000

    .line 6
    .line 7
    :cond_0
    move v4, p4

    .line 8
    and-int/lit8 p7, p7, 0x10

    .line 9
    .line 10
    if-eqz p7, :cond_1

    .line 11
    .line 12
    const/4 p5, 0x1

    .line 13
    :cond_1
    move-object v0, p0

    .line 14
    move-object v1, p1

    .line 15
    move-object v2, p2

    .line 16
    move v3, p3

    .line 17
    move v5, p5

    .line 18
    move-object v6, p6

    .line 19
    invoke-virtual/range {v0 .. v6}, Lio/ratex/RaTeXSpan$Companion;->create(Landroid/content/Context;Ljava/lang/String;FIZLq60;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final create(Landroid/content/Context;Ljava/lang/String;FILq60;)Ljava/lang/Object;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/String;",
            "FI",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    const/16 v7, 0x10

    const/4 v8, 0x0

    const/4 v5, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move v3, p3

    move v4, p4

    move-object v6, p5

    .line 22
    invoke-static/range {v0 .. v8}, Lio/ratex/RaTeXSpan$Companion;->create$default(Lio/ratex/RaTeXSpan$Companion;Landroid/content/Context;Ljava/lang/String;FIZLq60;ILjava/lang/Object;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final create(Landroid/content/Context;Ljava/lang/String;FIZLq60;)Ljava/lang/Object;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/String;",
            "FIZ",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    sget-object p0, Lhg0;->a:Lec0;

    .line 2
    .line 3
    sget-object p0, Lac0;->Y:Lac0;

    .line 4
    .line 5
    new-instance v0, Lio/ratex/RaTeXSpan$Companion$create$2;

    .line 6
    .line 7
    const/4 v6, 0x0

    .line 8
    move-object v1, p1

    .line 9
    move-object v2, p2

    .line 10
    move v5, p3

    .line 11
    move v4, p4

    .line 12
    move v3, p5

    .line 13
    invoke-direct/range {v0 .. v6}, Lio/ratex/RaTeXSpan$Companion$create$2;-><init>(Landroid/content/Context;Ljava/lang/String;ZIFLq60;)V

    .line 14
    .line 15
    .line 16
    invoke-static {p0, v0, p6}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method public final create(Landroid/content/Context;Ljava/lang/String;FLq60;)Ljava/lang/Object;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/String;",
            "F",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    const/16 v7, 0x18

    const/4 v8, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move v3, p3

    move-object v6, p4

    .line 21
    invoke-static/range {v0 .. v8}, Lio/ratex/RaTeXSpan$Companion;->create$default(Lio/ratex/RaTeXSpan$Companion;Landroid/content/Context;Ljava/lang/String;FIZLq60;ILjava/lang/Object;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method
