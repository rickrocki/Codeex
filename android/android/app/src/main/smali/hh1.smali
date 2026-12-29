.class public final Lhh1;
.super Lch1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a0:Loh1;

.field public final b0:Lih1;

.field public final c0:Lv00;

.field public final d0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Loh1;Lih1;Lv00;Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lon1;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lhh1;->a0:Loh1;

    .line 5
    .line 6
    iput-object p2, p0, Lhh1;->b0:Lih1;

    .line 7
    .line 8
    iput-object p3, p0, Lhh1;->c0:Lv00;

    .line 9
    .line 10
    iput-object p4, p0, Lhh1;->d0:Ljava/lang/Object;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final l()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final m(Ljava/lang/Throwable;)V
    .locals 5

    .line 1
    iget-object p1, p0, Lhh1;->c0:Lv00;

    .line 2
    .line 3
    invoke-static {p1}, Loh1;->W(Lon1;)Lv00;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lhh1;->a0:Loh1;

    .line 8
    .line 9
    iget-object v2, p0, Lhh1;->b0:Lih1;

    .line 10
    .line 11
    iget-object p0, p0, Lhh1;->d0:Ljava/lang/Object;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1, v2, v0, p0}, Loh1;->f0(Lih1;Lv00;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-nez v0, :cond_1

    .line 20
    .line 21
    :cond_0
    iget-object v0, v2, Lih1;->W:Llw1;

    .line 22
    .line 23
    new-instance v3, Lyl1;

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    invoke-direct {v3, v4}, Lyl1;-><init>(I)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, v3, v4}, Lon1;->b(Lon1;I)Z

    .line 30
    .line 31
    .line 32
    invoke-static {p1}, Loh1;->W(Lon1;)Lv00;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    if-eqz p1, :cond_2

    .line 37
    .line 38
    invoke-virtual {v1, v2, p1, p0}, Loh1;->f0(Lih1;Lv00;Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    if-eqz p1, :cond_2

    .line 43
    .line 44
    :cond_1
    return-void

    .line 45
    :cond_2
    invoke-virtual {v1, v2, p0}, Loh1;->z(Lih1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-virtual {v1, p0}, Loh1;->k(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    return-void
.end method
