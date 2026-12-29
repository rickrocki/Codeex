.class public final Lp01;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final g:Lp01;


# instance fields
.field public final a:[I

.field public final b:[I

.field public final c:Lq01;

.field public final d:S

.field public final e:S

.field public final f:Z


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 1
    new-instance v0, Lp01;

    .line 2
    .line 3
    const/16 v1, 0x1069

    .line 4
    .line 5
    const/16 v2, 0x1000

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    invoke-direct {v0, v1, v2, v3}, Lp01;-><init>(III)V

    .line 9
    .line 10
    .line 11
    new-instance v0, Lp01;

    .line 12
    .line 13
    const/16 v1, 0x409

    .line 14
    .line 15
    const/16 v2, 0x400

    .line 16
    .line 17
    invoke-direct {v0, v1, v2, v3}, Lp01;-><init>(III)V

    .line 18
    .line 19
    .line 20
    new-instance v0, Lp01;

    .line 21
    .line 22
    const/16 v1, 0x43

    .line 23
    .line 24
    const/16 v2, 0x40

    .line 25
    .line 26
    invoke-direct {v0, v1, v2, v3}, Lp01;-><init>(III)V

    .line 27
    .line 28
    .line 29
    new-instance v0, Lp01;

    .line 30
    .line 31
    const/16 v1, 0x13

    .line 32
    .line 33
    const/16 v2, 0x10

    .line 34
    .line 35
    invoke-direct {v0, v1, v2, v3}, Lp01;-><init>(III)V

    .line 36
    .line 37
    .line 38
    new-instance v0, Lp01;

    .line 39
    .line 40
    const/4 v1, 0x0

    .line 41
    const/16 v2, 0x11d

    .line 42
    .line 43
    const/16 v4, 0x100

    .line 44
    .line 45
    invoke-direct {v0, v2, v4, v1}, Lp01;-><init>(III)V

    .line 46
    .line 47
    .line 48
    sput-object v0, Lp01;->g:Lp01;

    .line 49
    .line 50
    new-instance v0, Lp01;

    .line 51
    .line 52
    const/16 v1, 0x12d

    .line 53
    .line 54
    invoke-direct {v0, v1, v4, v3}, Lp01;-><init>(III)V

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method public constructor <init>(III)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-short p1, p0, Lp01;->e:S

    .line 5
    .line 6
    iput-short p2, p0, Lp01;->d:S

    .line 7
    .line 8
    iput-boolean p3, p0, Lp01;->f:Z

    .line 9
    .line 10
    new-array p3, p2, [I

    .line 11
    .line 12
    iput-object p3, p0, Lp01;->a:[I

    .line 13
    .line 14
    new-array p3, p2, [I

    .line 15
    .line 16
    iput-object p3, p0, Lp01;->b:[I

    .line 17
    .line 18
    const/4 p3, 0x1

    .line 19
    const/4 v0, 0x0

    .line 20
    move v2, p3

    .line 21
    move v1, v0

    .line 22
    :goto_0
    if-ge v1, p2, :cond_1

    .line 23
    .line 24
    iget-object v3, p0, Lp01;->a:[I

    .line 25
    .line 26
    aput v2, v3, v1

    .line 27
    .line 28
    shl-int/2addr v2, p3

    .line 29
    if-lt v2, p2, :cond_0

    .line 30
    .line 31
    xor-int/2addr v2, p1

    .line 32
    add-int/lit8 v3, p2, -0x1

    .line 33
    .line 34
    and-int/2addr v2, v3

    .line 35
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    move p1, v0

    .line 39
    :goto_1
    add-int/lit8 v1, p2, -0x1

    .line 40
    .line 41
    if-ge p1, v1, :cond_2

    .line 42
    .line 43
    iget-object v1, p0, Lp01;->b:[I

    .line 44
    .line 45
    iget-object v2, p0, Lp01;->a:[I

    .line 46
    .line 47
    aget v2, v2, p1

    .line 48
    .line 49
    aput p1, v1, v2

    .line 50
    .line 51
    add-int/lit8 p1, p1, 0x1

    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_2
    new-instance p1, Lq01;

    .line 55
    .line 56
    filled-new-array {v0}, [I

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    invoke-direct {p1, p0, p2}, Lq01;-><init>(Lp01;[I)V

    .line 61
    .line 62
    .line 63
    iput-object p1, p0, Lp01;->c:Lq01;

    .line 64
    .line 65
    return-void
.end method


# virtual methods
.method public final a(II)I
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lp01;->b:[I

    .line 6
    .line 7
    aget p1, v0, p1

    .line 8
    .line 9
    aget p2, v0, p2

    .line 10
    .line 11
    add-int/2addr p1, p2

    .line 12
    iget-short p2, p0, Lp01;->d:S

    .line 13
    .line 14
    add-int/lit8 p2, p2, -0x1

    .line 15
    .line 16
    rem-int/2addr p1, p2

    .line 17
    iget-object p0, p0, Lp01;->a:[I

    .line 18
    .line 19
    aget p0, p0, p1

    .line 20
    .line 21
    return p0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "GF(0x"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-short v1, p0, Lp01;->e:S

    .line 9
    .line 10
    invoke-static {v1}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const/16 v1, 0x2c

    .line 18
    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    iget-short p0, p0, Lp01;->d:S

    .line 23
    .line 24
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const/16 p0, 0x29

    .line 28
    .line 29
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    return-object p0
.end method
