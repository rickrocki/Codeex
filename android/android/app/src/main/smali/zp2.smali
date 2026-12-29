.class public final Lzp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:Landroid/util/Size;

.field public final c:I

.field public final d:Ljava/lang/String;

.field public final e:Ly02;

.field public final f:Lc12;

.field public final g:Lx02;

.field public final h:La12;

.field public final i:Lhw1;

.field public final j:Lb12;

.field public k:Lxv;


# direct methods
.method public constructor <init>(ILandroid/util/Size;ILjava/lang/String;Ly02;Lc12;Lx02;La12;Lhw1;Lb12;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput p1, p0, Lzp2;->a:I

    .line 11
    .line 12
    iput-object p2, p0, Lzp2;->b:Landroid/util/Size;

    .line 13
    .line 14
    iput p3, p0, Lzp2;->c:I

    .line 15
    .line 16
    iput-object p4, p0, Lzp2;->d:Ljava/lang/String;

    .line 17
    .line 18
    iput-object p5, p0, Lzp2;->e:Ly02;

    .line 19
    .line 20
    iput-object p6, p0, Lzp2;->f:Lc12;

    .line 21
    .line 22
    iput-object p7, p0, Lzp2;->g:Lx02;

    .line 23
    .line 24
    iput-object p8, p0, Lzp2;->h:La12;

    .line 25
    .line 26
    iput-object p9, p0, Lzp2;->i:Lhw1;

    .line 27
    .line 28
    iput-object p10, p0, Lzp2;->j:Lb12;

    .line 29
    .line 30
    return-void
.end method


# virtual methods
.method public final a()Z
    .locals 8

    .line 1
    iget-object v0, p0, Lzp2;->h:La12;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide v0, v0, La12;->a:J

    .line 6
    .line 7
    const-wide/16 v2, 0x0

    .line 8
    .line 9
    invoke-static {v0, v1, v2, v3}, La12;->a(JJ)Z

    .line 10
    .line 11
    .line 12
    move-result v4

    .line 13
    if-nez v4, :cond_0

    .line 14
    .line 15
    const-wide/16 v4, 0x1

    .line 16
    .line 17
    invoke-static {v0, v1, v4, v5}, La12;->a(JJ)Z

    .line 18
    .line 19
    .line 20
    move-result v6

    .line 21
    if-nez v6, :cond_0

    .line 22
    .line 23
    const-wide/16 v6, 0x3

    .line 24
    .line 25
    invoke-static {v0, v1, v6, v7}, La12;->a(JJ)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-nez v0, :cond_0

    .line 30
    .line 31
    iget-object p0, p0, Lzp2;->j:Lb12;

    .line 32
    .line 33
    if-eqz p0, :cond_0

    .line 34
    .line 35
    iget-wide v0, p0, Lb12;->a:J

    .line 36
    .line 37
    invoke-static {v0, v1, v2, v3}, Lb12;->a(JJ)Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-nez p0, :cond_0

    .line 42
    .line 43
    invoke-static {v0, v1, v4, v5}, Lb12;->a(JJ)Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    if-nez p0, :cond_0

    .line 48
    .line 49
    const/4 p0, 0x0

    .line 50
    return p0

    .line 51
    :cond_0
    const/4 p0, 0x1

    .line 52
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lzp2;->a:I

    .line 2
    .line 3
    const-string v0, "Output-"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
