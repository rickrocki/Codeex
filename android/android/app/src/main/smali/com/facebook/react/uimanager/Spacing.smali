.class public final Lcom/facebook/react/uimanager/Spacing;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/Spacing$Companion;
    }
.end annotation


# static fields
.field public static final ALL:I = 0x8

.field public static final BLOCK:I = 0x9

.field public static final BLOCK_END:I = 0xa

.field public static final BLOCK_START:I = 0xb

.field public static final BOTTOM:I = 0x3

.field public static final Companion:Lcom/facebook/react/uimanager/Spacing$Companion;

.field public static final END:I = 0x5

.field public static final HORIZONTAL:I = 0x6

.field public static final LEFT:I = 0x0

.field public static final RIGHT:I = 0x2

.field public static final START:I = 0x4

.field public static final TOP:I = 0x1

.field public static final VERTICAL:I = 0x7

.field private static final flagsMap:[I


# instance fields
.field private final defaultValue:F

.field private hasAliasesSet:Z

.field private final spacing:[F

.field private valueFlags:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/Spacing$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/Spacing$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/Spacing;->Companion:Lcom/facebook/react/uimanager/Spacing$Companion;

    .line 8
    .line 9
    const/16 v0, 0xc

    .line 10
    .line 11
    new-array v0, v0, [I

    .line 12
    .line 13
    fill-array-data v0, :array_0

    .line 14
    .line 15
    .line 16
    sput-object v0, Lcom/facebook/react/uimanager/Spacing;->flagsMap:[I

    .line 17
    .line 18
    return-void

    :array_0
    .array-data 4
        0x1
        0x2
        0x4
        0x8
        0x10
        0x20
        0x40
        0x80
        0x100
        0x200
        0x400
        0x800
    .end array-data
.end method

.method public constructor <init>()V
    .locals 2

    .line 25
    sget-object v0, Lcom/facebook/react/uimanager/Spacing;->Companion:Lcom/facebook/react/uimanager/Spacing$Companion;

    invoke-static {v0}, Lcom/facebook/react/uimanager/Spacing$Companion;->access$newFullSpacingArray(Lcom/facebook/react/uimanager/Spacing$Companion;)[F

    move-result-object v0

    const/4 v1, 0x0

    invoke-direct {p0, v1, v0}, Lcom/facebook/react/uimanager/Spacing;-><init>(F[F)V

    return-void
.end method

.method public constructor <init>(F)V
    .locals 1

    .line 26
    sget-object v0, Lcom/facebook/react/uimanager/Spacing;->Companion:Lcom/facebook/react/uimanager/Spacing$Companion;

    invoke-static {v0}, Lcom/facebook/react/uimanager/Spacing$Companion;->access$newFullSpacingArray(Lcom/facebook/react/uimanager/Spacing$Companion;)[F

    move-result-object v0

    invoke-direct {p0, p1, v0}, Lcom/facebook/react/uimanager/Spacing;-><init>(F[F)V

    return-void
.end method

.method public constructor <init>(F[F)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput p1, p0, Lcom/facebook/react/uimanager/Spacing;->defaultValue:F

    iput-object p2, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/Spacing;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p1, Lcom/facebook/react/uimanager/Spacing;->defaultValue:F

    .line 5
    .line 6
    iget-object v1, p1, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 7
    .line 8
    array-length v2, v1

    .line 9
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([FI)[F

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/uimanager/Spacing;-><init>(F[F)V

    .line 14
    .line 15
    .line 16
    iget v0, p1, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 17
    .line 18
    iput v0, p0, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 19
    .line 20
    iget-boolean p1, p1, Lcom/facebook/react/uimanager/Spacing;->hasAliasesSet:Z

    .line 21
    .line 22
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/Spacing;->hasAliasesSet:Z

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final get(I)F
    .locals 4

    .line 1
    const/4 v0, 0x4

    .line 2
    if-eq p1, v0, :cond_0

    .line 3
    .line 4
    const/4 v0, 0x5

    .line 5
    if-eq p1, v0, :cond_0

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget v0, p0, Lcom/facebook/react/uimanager/Spacing;->defaultValue:F

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    :pswitch_0
    const/high16 v0, 0x7fc00000    # Float.NaN

    .line 14
    .line 15
    :goto_0
    iget v1, p0, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 16
    .line 17
    if-eqz v1, :cond_4

    .line 18
    .line 19
    sget-object v2, Lcom/facebook/react/uimanager/Spacing;->flagsMap:[I

    .line 20
    .line 21
    aget v3, v2, p1

    .line 22
    .line 23
    and-int/2addr v3, v1

    .line 24
    if-eqz v3, :cond_1

    .line 25
    .line 26
    iget-object p0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 27
    .line 28
    aget p0, p0, p1

    .line 29
    .line 30
    return p0

    .line 31
    :cond_1
    iget-boolean v3, p0, Lcom/facebook/react/uimanager/Spacing;->hasAliasesSet:Z

    .line 32
    .line 33
    if-eqz v3, :cond_4

    .line 34
    .line 35
    const/4 v3, 0x1

    .line 36
    if-eq p1, v3, :cond_2

    .line 37
    .line 38
    const/4 v3, 0x3

    .line 39
    if-eq p1, v3, :cond_2

    .line 40
    .line 41
    const/4 p1, 0x6

    .line 42
    goto :goto_1

    .line 43
    :cond_2
    const/4 p1, 0x7

    .line 44
    :goto_1
    aget v3, v2, p1

    .line 45
    .line 46
    and-int/2addr v3, v1

    .line 47
    if-eqz v3, :cond_3

    .line 48
    .line 49
    iget-object p0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 50
    .line 51
    aget p0, p0, p1

    .line 52
    .line 53
    return p0

    .line 54
    :cond_3
    const/16 p1, 0x8

    .line 55
    .line 56
    aget v2, v2, p1

    .line 57
    .line 58
    and-int/2addr v1, v2

    .line 59
    if-eqz v1, :cond_4

    .line 60
    .line 61
    iget-object p0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 62
    .line 63
    aget p0, p0, p1

    .line 64
    .line 65
    return p0

    .line 66
    :cond_4
    return v0

    .line 67
    :pswitch_data_0
    .packed-switch 0x9
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final getRaw(I)F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 2
    .line 3
    aget p0, p0, p1

    .line 4
    .line 5
    return p0
.end method

.method public final getWithFallback(II)F
    .locals 2

    .line 1
    iget v0, p0, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/uimanager/Spacing;->flagsMap:[I

    .line 4
    .line 5
    aget v1, v1, p1

    .line 6
    .line 7
    and-int/2addr v0, v1

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-object p0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 11
    .line 12
    aget p0, p0, p1

    .line 13
    .line 14
    return p0

    .line 15
    :cond_0
    invoke-virtual {p0, p2}, Lcom/facebook/react/uimanager/Spacing;->get(I)F

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0
.end method

.method public final reset()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 2
    .line 3
    const/high16 v1, 0x7fc00000    # Float.NaN

    .line 4
    .line 5
    invoke-static {v1, v0}, Lbb;->q(F[F)V

    .line 6
    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/Spacing;->hasAliasesSet:Z

    .line 10
    .line 11
    iput v0, p0, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 12
    .line 13
    return-void
.end method

.method public final set(IF)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 2
    .line 3
    aget v0, v0, p1

    .line 4
    .line 5
    invoke-static {v0, p2}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x0

    .line 10
    if-nez v0, :cond_3

    .line 11
    .line 12
    iget-object v0, p0, Lcom/facebook/react/uimanager/Spacing;->spacing:[F

    .line 13
    .line 14
    aput p2, v0, p1

    .line 15
    .line 16
    invoke-static {p2}, La04;->a(F)Z

    .line 17
    .line 18
    .line 19
    move-result p2

    .line 20
    iget v0, p0, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 21
    .line 22
    if-eqz p2, :cond_0

    .line 23
    .line 24
    sget-object p2, Lcom/facebook/react/uimanager/Spacing;->flagsMap:[I

    .line 25
    .line 26
    aget p1, p2, p1

    .line 27
    .line 28
    not-int p1, p1

    .line 29
    and-int/2addr v0, p1

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    sget-object p2, Lcom/facebook/react/uimanager/Spacing;->flagsMap:[I

    .line 32
    .line 33
    aget p1, p2, p1

    .line 34
    .line 35
    or-int/2addr v0, p1

    .line 36
    :goto_0
    iput v0, p0, Lcom/facebook/react/uimanager/Spacing;->valueFlags:I

    .line 37
    .line 38
    const/16 p1, 0x8

    .line 39
    .line 40
    aget p1, p2, p1

    .line 41
    .line 42
    and-int/2addr p1, v0

    .line 43
    const/4 v2, 0x1

    .line 44
    if-nez p1, :cond_1

    .line 45
    .line 46
    const/4 p1, 0x7

    .line 47
    aget p1, p2, p1

    .line 48
    .line 49
    and-int/2addr p1, v0

    .line 50
    if-nez p1, :cond_1

    .line 51
    .line 52
    const/4 p1, 0x6

    .line 53
    aget p1, p2, p1

    .line 54
    .line 55
    and-int/2addr p1, v0

    .line 56
    if-nez p1, :cond_1

    .line 57
    .line 58
    const/16 p1, 0x9

    .line 59
    .line 60
    aget p1, p2, p1

    .line 61
    .line 62
    and-int/2addr v0, p1

    .line 63
    if-eqz v0, :cond_2

    .line 64
    .line 65
    :cond_1
    move v1, v2

    .line 66
    :cond_2
    iput-boolean v1, p0, Lcom/facebook/react/uimanager/Spacing;->hasAliasesSet:Z

    .line 67
    .line 68
    return v2

    .line 69
    :cond_3
    return v1
.end method
