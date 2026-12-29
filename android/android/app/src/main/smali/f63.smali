.class public final Lf63;
.super Lq21;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Le63;


# instance fields
.field public final a:Le63;

.field public final b:Lar0;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Le63;->Y:Le63;

    .line 2
    .line 3
    sput-object v0, Lf63;->c:Le63;

    .line 4
    .line 5
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lq21;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Le63;->a0:Le63;

    .line 5
    .line 6
    iput-object v0, p0, Lf63;->a:Le63;

    .line 7
    .line 8
    sget-object v0, Lar0;->Y:Lar0;

    .line 9
    .line 10
    iput-object v0, p0, Lf63;->b:Lar0;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final a()Lar0;
    .locals 0

    .line 1
    iget-object p0, p0, Lf63;->b:Lar0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final b(Ldt;Lmk2;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lf63;->a:Le63;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    const/4 p2, 0x1

    .line 8
    if-eqz p0, :cond_2

    .line 9
    .line 10
    if-eq p0, p2, :cond_2

    .line 11
    .line 12
    const/4 p2, 0x2

    .line 13
    if-eq p0, p2, :cond_1

    .line 14
    .line 15
    const/4 p2, 0x3

    .line 16
    if-ne p0, p2, :cond_0

    .line 17
    .line 18
    invoke-interface {p1}, Ldt;->F0()Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0

    .line 23
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return p0

    .line 28
    :cond_1
    invoke-interface {p1}, Ldt;->p()Z

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    return p0

    .line 33
    :cond_2
    return p2
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lf63;->a:Le63;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string v0, "VideoStabilizationFeature(mode="

    .line 8
    .line 9
    const-string v1, ")"

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
