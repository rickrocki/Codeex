.class public final Lio/ratex/RaTeXColor;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/RaTeXColor$$serializer;,
        Lio/ratex/RaTeXColor$Companion;
    }
.end annotation


# static fields
.field private static final Black:Lio/ratex/RaTeXColor;

.field public static final Companion:Lio/ratex/RaTeXColor$Companion;


# instance fields
.field private final a:F

.field private final b:F

.field private final g:F

.field private final r:F


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lio/ratex/RaTeXColor$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/RaTeXColor$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/RaTeXColor;->Companion:Lio/ratex/RaTeXColor$Companion;

    .line 8
    .line 9
    new-instance v0, Lio/ratex/RaTeXColor;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    const/high16 v2, 0x3f800000    # 1.0f

    .line 13
    .line 14
    invoke-direct {v0, v1, v1, v1, v2}, Lio/ratex/RaTeXColor;-><init>(FFFF)V

    .line 15
    .line 16
    .line 17
    sput-object v0, Lio/ratex/RaTeXColor;->Black:Lio/ratex/RaTeXColor;

    .line 18
    .line 19
    return-void
.end method

.method public constructor <init>(FFFF)V
    .locals 0

    .line 30
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 31
    iput p1, p0, Lio/ratex/RaTeXColor;->r:F

    .line 32
    iput p2, p0, Lio/ratex/RaTeXColor;->g:F

    .line 33
    iput p3, p0, Lio/ratex/RaTeXColor;->b:F

    .line 34
    iput p4, p0, Lio/ratex/RaTeXColor;->a:F

    return-void
.end method

.method public synthetic constructor <init>(IFFFFLek2;)V
    .locals 1

    .line 1
    and-int/lit8 p6, p1, 0xf

    .line 2
    .line 3
    const/16 v0, 0xf

    .line 4
    .line 5
    if-ne v0, p6, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput p2, p0, Lio/ratex/RaTeXColor;->r:F

    .line 11
    .line 12
    iput p3, p0, Lio/ratex/RaTeXColor;->g:F

    .line 13
    .line 14
    iput p4, p0, Lio/ratex/RaTeXColor;->b:F

    .line 15
    .line 16
    iput p5, p0, Lio/ratex/RaTeXColor;->a:F

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 20
    .line 21
    invoke-virtual {p0}, Lio/ratex/RaTeXColor$$serializer;->getDescriptor()Lak2;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p1, v0, p0}, Lhv3;->c(IILak2;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    throw p0
.end method

.method public static final synthetic access$getBlack$cp()Lio/ratex/RaTeXColor;
    .locals 1

    .line 1
    sget-object v0, Lio/ratex/RaTeXColor;->Black:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lio/ratex/RaTeXColor;FFFFILjava/lang/Object;)Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lio/ratex/RaTeXColor;->r:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lio/ratex/RaTeXColor;->g:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lio/ratex/RaTeXColor;->b:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lio/ratex/RaTeXColor;->a:F

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lio/ratex/RaTeXColor;->copy(FFFF)Lio/ratex/RaTeXColor;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/RaTeXColor;Lr40;Lak2;)V
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->r:F

    .line 2
    .line 3
    invoke-interface {p1}, Lr40;->f()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p1}, Lr40;->f()V

    .line 7
    .line 8
    .line 9
    invoke-interface {p1}, Lr40;->f()V

    .line 10
    .line 11
    .line 12
    invoke-interface {p1}, Lr40;->f()V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->r:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->g:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->b:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->a:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FFFF)Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    new-instance p0, Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lio/ratex/RaTeXColor;-><init>(FFFF)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lio/ratex/RaTeXColor;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lio/ratex/RaTeXColor;

    .line 12
    .line 13
    iget v1, p0, Lio/ratex/RaTeXColor;->r:F

    .line 14
    .line 15
    iget v3, p1, Lio/ratex/RaTeXColor;->r:F

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget v1, p0, Lio/ratex/RaTeXColor;->g:F

    .line 25
    .line 26
    iget v3, p1, Lio/ratex/RaTeXColor;->g:F

    .line 27
    .line 28
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget v1, p0, Lio/ratex/RaTeXColor;->b:F

    .line 36
    .line 37
    iget v3, p1, Lio/ratex/RaTeXColor;->b:F

    .line 38
    .line 39
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget p0, p0, Lio/ratex/RaTeXColor;->a:F

    .line 47
    .line 48
    iget p1, p1, Lio/ratex/RaTeXColor;->a:F

    .line 49
    .line 50
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-eqz p0, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    return v0
.end method

.method public final getA()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->a:F

    .line 2
    .line 3
    return p0
.end method

.method public final getB()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->b:F

    .line 2
    .line 3
    return p0
.end method

.method public final getG()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->g:F

    .line 2
    .line 3
    return p0
.end method

.method public final getR()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXColor;->r:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lio/ratex/RaTeXColor;->r:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->hashCode(F)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget v2, p0, Lio/ratex/RaTeXColor;->g:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lio/ratex/RaTeXColor;->b:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget p0, p0, Lio/ratex/RaTeXColor;->a:F

    .line 23
    .line 24
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public final toArgb()I
    .locals 6

    .line 1
    iget v0, p0, Lio/ratex/RaTeXColor;->a:F

    .line 2
    .line 3
    const/high16 v1, 0x437f0000    # 255.0f

    .line 4
    .line 5
    mul-float/2addr v0, v1

    .line 6
    float-to-int v0, v0

    .line 7
    const/4 v2, 0x0

    .line 8
    const/16 v3, 0xff

    .line 9
    .line 10
    invoke-static {v0, v2, v3}, Lhw3;->c(III)I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iget v4, p0, Lio/ratex/RaTeXColor;->r:F

    .line 15
    .line 16
    mul-float/2addr v4, v1

    .line 17
    float-to-int v4, v4

    .line 18
    invoke-static {v4, v2, v3}, Lhw3;->c(III)I

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    iget v5, p0, Lio/ratex/RaTeXColor;->g:F

    .line 23
    .line 24
    mul-float/2addr v5, v1

    .line 25
    float-to-int v5, v5

    .line 26
    invoke-static {v5, v2, v3}, Lhw3;->c(III)I

    .line 27
    .line 28
    .line 29
    move-result v5

    .line 30
    iget p0, p0, Lio/ratex/RaTeXColor;->b:F

    .line 31
    .line 32
    mul-float/2addr p0, v1

    .line 33
    float-to-int p0, p0

    .line 34
    invoke-static {p0, v2, v3}, Lhw3;->c(III)I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    shl-int/lit8 v0, v0, 0x18

    .line 39
    .line 40
    shl-int/lit8 v4, v4, 0x10

    .line 41
    .line 42
    or-int/2addr v0, v4

    .line 43
    shl-int/lit8 v5, v5, 0x8

    .line 44
    .line 45
    or-int/2addr v0, v5

    .line 46
    or-int/2addr v0, p0

    .line 47
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget v0, p0, Lio/ratex/RaTeXColor;->r:F

    .line 2
    .line 3
    iget v1, p0, Lio/ratex/RaTeXColor;->g:F

    .line 4
    .line 5
    iget v2, p0, Lio/ratex/RaTeXColor;->b:F

    .line 6
    .line 7
    iget p0, p0, Lio/ratex/RaTeXColor;->a:F

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "RaTeXColor(r="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", g="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", b="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", a="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
