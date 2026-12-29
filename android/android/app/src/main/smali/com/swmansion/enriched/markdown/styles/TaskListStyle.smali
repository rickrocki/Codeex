.class public final Lcom/swmansion/enriched/markdown/styles/TaskListStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;


# instance fields
.field private final borderColor:I

.field private final checkboxBorderRadius:F

.field private final checkboxSize:F

.field private final checkedColor:I

.field private final checkedStrikethrough:Z

.field private final checkedTextColor:I

.field private final checkmarkColor:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IIFFIIZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 7
    .line 8
    iput p3, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 9
    .line 10
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 11
    .line 12
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 13
    .line 14
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 15
    .line 16
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 17
    .line 18
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/TaskListStyle;IIFFIIZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 26
    .line 27
    if-eqz p9, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget p6, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 38
    .line 39
    if-eqz p8, :cond_6

    .line 40
    .line 41
    iget-boolean p7, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 42
    .line 43
    :cond_6
    move p8, p6

    .line 44
    move p9, p7

    .line 45
    move p6, p4

    .line 46
    move p7, p5

    .line 47
    move p4, p2

    .line 48
    move p5, p3

    .line 49
    move-object p2, p0

    .line 50
    move p3, p1

    .line 51
    invoke-virtual/range {p2 .. p9}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->copy(IIFFIIZ)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component6()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(IIFFIIZ)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;-><init>(IIFFIIZ)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 21
    .line 22
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 28
    .line 29
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 30
    .line 31
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-eqz v1, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 39
    .line 40
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 41
    .line 42
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-eqz v1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 50
    .line 51
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 52
    .line 53
    if-eq v1, v3, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 57
    .line 58
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 59
    .line 60
    if-eq v1, v3, :cond_7

    .line 61
    .line 62
    return v2

    .line 63
    :cond_7
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 64
    .line 65
    iget-boolean p1, p1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 66
    .line 67
    if-eq p0, p1, :cond_8

    .line 68
    .line 69
    return v2

    .line 70
    :cond_8
    return v0
.end method

.method public final getBorderColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCheckboxBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getCheckboxSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getCheckedColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCheckedStrikethrough()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCheckedTextColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCheckmarkColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 29
    .line 30
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 35
    .line 36
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 41
    .line 42
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    add-int/2addr p0, v0

    .line 47
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 9

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedColor:I

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->borderColor:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxSize:F

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkboxBorderRadius:F

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkmarkColor:I

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedTextColor:I

    .line 12
    .line 13
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->checkedStrikethrough:Z

    .line 14
    .line 15
    const-string v6, ", borderColor="

    .line 16
    .line 17
    const-string v7, ", checkboxSize="

    .line 18
    .line 19
    const-string v8, "TaskListStyle(checkedColor="

    .line 20
    .line 21
    invoke-static {v8, v6, v0, v1, v7}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    const-string v1, ", checkboxBorderRadius="

    .line 26
    .line 27
    const-string v6, ", checkmarkColor="

    .line 28
    .line 29
    invoke-static {v0, v2, v1, v3, v6}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 30
    .line 31
    .line 32
    const-string v1, ", checkedTextColor="

    .line 33
    .line 34
    const-string v2, ", checkedStrikethrough="

    .line 35
    .line 36
    invoke-static {v0, v4, v1, v5, v2}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string p0, ")"

    .line 43
    .line 44
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    return-object p0
.end method
