.class public Lzg;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final e:Lxg;

.field public static final f:[B


# instance fields
.field public final a:Z

.field public final b:Z

.field public final c:I

.field public final d:I


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lxg;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, -0x1

    .line 5
    invoke-direct {v0, v1, v1, v2}, Lzg;-><init>(ZZI)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lzg;->e:Lxg;

    .line 9
    .line 10
    const/4 v0, 0x2

    .line 11
    new-array v0, v0, [B

    .line 12
    .line 13
    fill-array-data v0, :array_0

    .line 14
    .line 15
    .line 16
    sput-object v0, Lzg;->f:[B

    .line 17
    .line 18
    new-instance v0, Lzg;

    .line 19
    .line 20
    const/4 v3, 0x1

    .line 21
    invoke-direct {v0, v3, v1, v2}, Lzg;-><init>(ZZI)V

    .line 22
    .line 23
    .line 24
    new-instance v0, Lzg;

    .line 25
    .line 26
    const/16 v2, 0x4c

    .line 27
    .line 28
    invoke-direct {v0, v1, v3, v2}, Lzg;-><init>(ZZI)V

    .line 29
    .line 30
    .line 31
    new-instance v0, Lzg;

    .line 32
    .line 33
    const/16 v2, 0x40

    .line 34
    .line 35
    invoke-direct {v0, v1, v3, v2}, Lzg;-><init>(ZZI)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :array_0
    .array-data 1
        0xdt
        0xat
    .end array-data
.end method

.method public constructor <init>(ZZI)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lzg;->a:Z

    .line 5
    .line 6
    iput-boolean p2, p0, Lzg;->b:Z

    .line 7
    .line 8
    iput p3, p0, Lzg;->c:I

    .line 9
    .line 10
    if-eqz p1, :cond_0

    .line 11
    .line 12
    if-eqz p2, :cond_0

    .line 13
    .line 14
    const-string p0, "Failed requirement."

    .line 15
    .line 16
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    throw p0

    .line 21
    :cond_0
    div-int/lit8 p3, p3, 0x4

    .line 22
    .line 23
    iput p3, p0, Lzg;->d:I

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final a(I)I
    .locals 2

    .line 1
    div-int/lit8 v0, p1, 0x3

    .line 2
    .line 3
    rem-int/lit8 p1, p1, 0x3

    .line 4
    .line 5
    shl-int/lit8 v0, v0, 0x2

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    add-int/lit8 v0, v0, 0x4

    .line 10
    .line 11
    :cond_0
    const-string p1, "Input is too big"

    .line 12
    .line 13
    if-ltz v0, :cond_3

    .line 14
    .line 15
    iget-boolean v1, p0, Lzg;->b:Z

    .line 16
    .line 17
    if-eqz v1, :cond_1

    .line 18
    .line 19
    add-int/lit8 v1, v0, -0x1

    .line 20
    .line 21
    iget p0, p0, Lzg;->c:I

    .line 22
    .line 23
    div-int/2addr v1, p0

    .line 24
    shl-int/lit8 v1, v1, 0x1

    .line 25
    .line 26
    add-int/2addr v0, v1

    .line 27
    :cond_1
    if-ltz v0, :cond_2

    .line 28
    .line 29
    return v0

    .line 30
    :cond_2
    invoke-static {p1}, Lkk;->h(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    :goto_0
    const/4 p0, 0x0

    .line 34
    return p0

    .line 35
    :cond_3
    invoke-static {p1}, Lkk;->h(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0
.end method
