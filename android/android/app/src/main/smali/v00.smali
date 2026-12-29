.class public final Lv00;
.super Lch1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lu00;


# instance fields
.field public final a0:Loh1;


# direct methods
.method public constructor <init>(Loh1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lon1;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lv00;->a0:Loh1;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Throwable;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lch1;->k()Loh1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0, p1}, Loh1;->u(Ljava/lang/Throwable;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final getParent()Lzg1;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lch1;->k()Loh1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final l()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final m(Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    iget-object p1, p0, Lv00;->a0:Loh1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lch1;->k()Loh1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p1, p0}, Loh1;->n(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method
