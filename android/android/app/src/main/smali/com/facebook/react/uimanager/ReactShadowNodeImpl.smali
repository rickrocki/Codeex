.class public Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/ReactShadowNode;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lcom/facebook/react/uimanager/ReactShadowNode<",
        "Lcom/facebook/react/uimanager/ReactShadowNodeImpl;",
        ">;"
    }
.end annotation

.annotation runtime Ljava/lang/Deprecated;
    since = "This class is part of Legacy Architecture and will be removed in a future release"
.end annotation


# static fields
.field private static final sYogaConfig:Llc3;


# instance fields
.field private mChildren:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Lcom/facebook/react/uimanager/ReactShadowNodeImpl;",
            ">;"
        }
    .end annotation
.end field

.field private final mDefaultPadding:Lcom/facebook/react/uimanager/Spacing;

.field private mHeightMeasureSpec:Ljava/lang/Integer;

.field private mIsLayoutOnly:Z

.field private mLayoutParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

.field private mNativeChildren:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Lcom/facebook/react/uimanager/ReactShadowNodeImpl;",
            ">;"
        }
    .end annotation
.end field

.field private mNativeParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

.field private mNodeUpdated:Z

.field private final mPadding:[F

.field private final mPaddingIsPercent:[Z

.field private mParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

.field private mReactTag:I

.field private mRootTag:I

.field private mScreenHeight:I

.field private mScreenWidth:I

.field private mScreenX:I

.field private mScreenY:I

.field private mShouldNotifyOnLayout:Z

.field private mThemedContext:Lcom/facebook/react/uimanager/ThemedReactContext;

.field private mTotalNativeChildren:I

.field private mViewClassName:Ljava/lang/String;

.field private mWidthMeasureSpec:Ljava/lang/Integer;

.field private mYogaNode:Lvc3;


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 1
    new-instance v0, Lmc3;

    .line 2
    .line 3
    invoke-static {}, Lcom/facebook/yoga/YogaNative;->jni_YGConfigNewJNI()J

    .line 4
    .line 5
    .line 6
    move-result-wide v1

    .line 7
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-wide v1, v0, Lmc3;->a:J

    .line 11
    .line 12
    const-wide/16 v3, 0x0

    .line 13
    .line 14
    cmp-long v3, v1, v3

    .line 15
    .line 16
    if-eqz v3, :cond_0

    .line 17
    .line 18
    sput-object v0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->sYogaConfig:Llc3;

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    invoke-static {v1, v2, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGConfigSetPointScaleFactorJNI(JF)V

    .line 22
    .line 23
    .line 24
    iget-wide v0, v0, Lmc3;->a:J

    .line 25
    .line 26
    const v2, 0x7fffffff

    .line 27
    .line 28
    .line 29
    invoke-static {v0, v1, v2}, Lcom/facebook/yoga/YogaNative;->jni_YGConfigSetErrataJNI(JI)V

    .line 30
    .line 31
    .line 32
    const-string v0, "ReactShadowNodeImpl"

    .line 33
    .line 34
    sget-object v1, Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;->ERROR:Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;

    .line 35
    .line 36
    invoke-static {v0, v1}, Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogger;->assertLegacyArchitecture(Ljava/lang/String;Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :cond_0
    const-string v0, "Failed to allocate native memory"

    .line 41
    .line 42
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public constructor <init>()V
    .locals 9

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    iput v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 9
    .line 10
    const/16 v1, 0x9

    .line 11
    .line 12
    new-array v2, v1, [F

    .line 13
    .line 14
    iput-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 15
    .line 16
    new-array v1, v1, [Z

    .line 17
    .line 18
    iput-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPaddingIsPercent:[Z

    .line 19
    .line 20
    new-instance v1, Lcom/facebook/react/uimanager/Spacing;

    .line 21
    .line 22
    const/4 v3, 0x0

    .line 23
    invoke-direct {v1, v3}, Lcom/facebook/react/uimanager/Spacing;-><init>(F)V

    .line 24
    .line 25
    .line 26
    iput-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mDefaultPadding:Lcom/facebook/react/uimanager/Spacing;

    .line 27
    .line 28
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isVirtual()Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    const/4 v3, 0x0

    .line 33
    if-nez v1, :cond_1

    .line 34
    .line 35
    sget-object v1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->sYogaConfig:Llc3;

    .line 36
    .line 37
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    new-instance v4, Lwc3;

    .line 41
    .line 42
    move-object v5, v1

    .line 43
    check-cast v5, Lmc3;

    .line 44
    .line 45
    iget-wide v5, v5, Lmc3;->a:J

    .line 46
    .line 47
    invoke-static {v5, v6}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeNewWithConfigJNI(J)J

    .line 48
    .line 49
    .line 50
    move-result-wide v5

    .line 51
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 52
    .line 53
    .line 54
    iput-boolean v0, v4, Lcom/facebook/yoga/YogaNodeJNIBase;->a0:Z

    .line 55
    .line 56
    const-wide/16 v7, 0x0

    .line 57
    .line 58
    cmp-long v0, v5, v7

    .line 59
    .line 60
    if-eqz v0, :cond_0

    .line 61
    .line 62
    iput-wide v5, v4, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 63
    .line 64
    iput-object v1, v4, Lcom/facebook/yoga/YogaNodeJNIBase;->X:Llc3;

    .line 65
    .line 66
    iput-object v4, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 67
    .line 68
    const/high16 p0, 0x7fc00000    # Float.NaN

    .line 69
    .line 70
    invoke-static {v2, p0}, Ljava/util/Arrays;->fill([FF)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :cond_0
    const-string p0, "Failed to allocate native memory"

    .line 75
    .line 76
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    throw v3

    .line 80
    :cond_1
    iput-object v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 81
    .line 82
    return-void
.end method

.method private getHierarchyInfoWithIndentation(Ljava/lang/StringBuilder;I)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    if-ge v1, p2, :cond_0

    .line 4
    .line 5
    const-string v2, "  "

    .line 6
    .line 7
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 8
    .line 9
    .line 10
    add-int/lit8 v1, v1, 0x1

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    const-string v1, "<"

    .line 14
    .line 15
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-virtual {v1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v1, " view=\'"

    .line 30
    .line 31
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getViewClass()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string v1, "\' tag="

    .line 42
    .line 43
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getReactTag()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 54
    .line 55
    if-eqz v1, :cond_1

    .line 56
    .line 57
    const-string v1, " layout=\'x:"

    .line 58
    .line 59
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getScreenX()I

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v1, " y:"

    .line 70
    .line 71
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getScreenY()I

    .line 75
    .line 76
    .line 77
    move-result v1

    .line 78
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    const-string v1, " w:"

    .line 82
    .line 83
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutWidth()F

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    const-string v1, " h:"

    .line 94
    .line 95
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutHeight()F

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    const-string v1, "\'"

    .line 106
    .line 107
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_1
    const-string v1, "(virtual node)"

    .line 112
    .line 113
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    :goto_1
    const-string v1, ">\n"

    .line 117
    .line 118
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildCount()I

    .line 122
    .line 123
    .line 124
    move-result v1

    .line 125
    if-eqz v1, :cond_2

    .line 126
    .line 127
    :goto_2
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildCount()I

    .line 128
    .line 129
    .line 130
    move-result v1

    .line 131
    if-ge v0, v1, :cond_2

    .line 132
    .line 133
    invoke-virtual {p0, v0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 134
    .line 135
    .line 136
    move-result-object v1

    .line 137
    add-int/lit8 v2, p2, 0x1

    .line 138
    .line 139
    invoke-direct {v1, p1, v2}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getHierarchyInfoWithIndentation(Ljava/lang/StringBuilder;I)V

    .line 140
    .line 141
    .line 142
    add-int/lit8 v0, v0, 0x1

    .line 143
    .line 144
    goto :goto_2

    .line 145
    :cond_2
    return-void
.end method

.method private getTotalNativeNodeContributionToParent()I
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method private updateNativeChildrenCountInParent(I)V
    .locals 0

    .line 1
    return-void
.end method

.method private updatePadding()V
    .locals 6

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    const/16 v1, 0x8

    .line 3
    .line 4
    if-gt v0, v1, :cond_4

    .line 5
    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    const/4 v2, 0x2

    .line 9
    if-eq v0, v2, :cond_1

    .line 10
    .line 11
    const/4 v2, 0x4

    .line 12
    if-eq v0, v2, :cond_1

    .line 13
    .line 14
    const/4 v2, 0x5

    .line 15
    if-eq v0, v2, :cond_1

    .line 16
    .line 17
    const/4 v2, 0x1

    .line 18
    if-eq v0, v2, :cond_0

    .line 19
    .line 20
    const/4 v2, 0x3

    .line 21
    if-eq v0, v2, :cond_0

    .line 22
    .line 23
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 24
    .line 25
    aget v1, v1, v0

    .line 26
    .line 27
    invoke-static {v1}, La04;->a(F)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 34
    .line 35
    invoke-static {v0}, Lpc3;->a(I)Lpc3;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    iget-object v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mDefaultPadding:Lcom/facebook/react/uimanager/Spacing;

    .line 40
    .line 41
    invoke-virtual {v3, v0}, Lcom/facebook/react/uimanager/Spacing;->getRaw(I)F

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    check-cast v1, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 46
    .line 47
    iget-wide v4, v1, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 48
    .line 49
    iget-byte v1, v2, Lpc3;->W:B

    .line 50
    .line 51
    invoke-static {v4, v5, v1, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPaddingJNI(JIF)V

    .line 52
    .line 53
    .line 54
    goto/16 :goto_1

    .line 55
    .line 56
    :cond_0
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 57
    .line 58
    aget v2, v2, v0

    .line 59
    .line 60
    invoke-static {v2}, La04;->a(F)Z

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    if-eqz v2, :cond_2

    .line 65
    .line 66
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 67
    .line 68
    const/4 v3, 0x7

    .line 69
    aget v2, v2, v3

    .line 70
    .line 71
    invoke-static {v2}, La04;->a(F)Z

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    if-eqz v2, :cond_2

    .line 76
    .line 77
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 78
    .line 79
    aget v1, v2, v1

    .line 80
    .line 81
    invoke-static {v1}, La04;->a(F)Z

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    if-eqz v1, :cond_2

    .line 86
    .line 87
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 88
    .line 89
    invoke-static {v0}, Lpc3;->a(I)Lpc3;

    .line 90
    .line 91
    .line 92
    move-result-object v2

    .line 93
    iget-object v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mDefaultPadding:Lcom/facebook/react/uimanager/Spacing;

    .line 94
    .line 95
    invoke-virtual {v3, v0}, Lcom/facebook/react/uimanager/Spacing;->getRaw(I)F

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    check-cast v1, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 100
    .line 101
    iget-wide v4, v1, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 102
    .line 103
    iget-byte v1, v2, Lpc3;->W:B

    .line 104
    .line 105
    invoke-static {v4, v5, v1, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPaddingJNI(JIF)V

    .line 106
    .line 107
    .line 108
    goto :goto_1

    .line 109
    :cond_1
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 110
    .line 111
    aget v2, v2, v0

    .line 112
    .line 113
    invoke-static {v2}, La04;->a(F)Z

    .line 114
    .line 115
    .line 116
    move-result v2

    .line 117
    if-eqz v2, :cond_2

    .line 118
    .line 119
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 120
    .line 121
    const/4 v3, 0x6

    .line 122
    aget v2, v2, v3

    .line 123
    .line 124
    invoke-static {v2}, La04;->a(F)Z

    .line 125
    .line 126
    .line 127
    move-result v2

    .line 128
    if-eqz v2, :cond_2

    .line 129
    .line 130
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 131
    .line 132
    aget v1, v2, v1

    .line 133
    .line 134
    invoke-static {v1}, La04;->a(F)Z

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    if-eqz v1, :cond_2

    .line 139
    .line 140
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 141
    .line 142
    invoke-static {v0}, Lpc3;->a(I)Lpc3;

    .line 143
    .line 144
    .line 145
    move-result-object v2

    .line 146
    iget-object v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mDefaultPadding:Lcom/facebook/react/uimanager/Spacing;

    .line 147
    .line 148
    invoke-virtual {v3, v0}, Lcom/facebook/react/uimanager/Spacing;->getRaw(I)F

    .line 149
    .line 150
    .line 151
    move-result v3

    .line 152
    check-cast v1, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 153
    .line 154
    iget-wide v4, v1, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 155
    .line 156
    iget-byte v1, v2, Lpc3;->W:B

    .line 157
    .line 158
    invoke-static {v4, v5, v1, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPaddingJNI(JIF)V

    .line 159
    .line 160
    .line 161
    goto :goto_1

    .line 162
    :cond_2
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPaddingIsPercent:[Z

    .line 163
    .line 164
    aget-boolean v1, v1, v0

    .line 165
    .line 166
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 167
    .line 168
    if-eqz v1, :cond_3

    .line 169
    .line 170
    invoke-static {v0}, Lpc3;->a(I)Lpc3;

    .line 171
    .line 172
    .line 173
    move-result-object v1

    .line 174
    iget-object v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 175
    .line 176
    aget v3, v3, v0

    .line 177
    .line 178
    check-cast v2, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 179
    .line 180
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 181
    .line 182
    .line 183
    iget-wide v4, v2, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 184
    .line 185
    iget-byte v1, v1, Lpc3;->W:B

    .line 186
    .line 187
    invoke-static {v4, v5, v1, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPaddingPercentJNI(JIF)V

    .line 188
    .line 189
    .line 190
    goto :goto_1

    .line 191
    :cond_3
    invoke-static {v0}, Lpc3;->a(I)Lpc3;

    .line 192
    .line 193
    .line 194
    move-result-object v1

    .line 195
    iget-object v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 196
    .line 197
    aget v3, v3, v0

    .line 198
    .line 199
    check-cast v2, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 200
    .line 201
    iget-wide v4, v2, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 202
    .line 203
    iget-byte v1, v1, Lpc3;->W:B

    .line 204
    .line 205
    invoke-static {v4, v5, v1, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPaddingJNI(JIF)V

    .line 206
    .line 207
    .line 208
    :goto_1
    add-int/lit8 v0, v0, 0x1

    .line 209
    .line 210
    goto/16 :goto_0

    .line 211
    .line 212
    :cond_4
    return-void
.end method


# virtual methods
.method public bridge synthetic addChildAt(Lcom/facebook/react/uimanager/ReactShadowNode;I)V
    .locals 0

    .line 137
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->addChildAt(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;I)V

    return-void
.end method

.method public addChildAt(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;I)V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    const/4 v1, 0x4

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v0, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 12
    .line 13
    :cond_0
    invoke-virtual {v0, p2, p1}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    iput-object p0, p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 19
    .line 20
    if-eqz v0, :cond_4

    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isYogaLeafNode()Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-nez v0, :cond_4

    .line 27
    .line 28
    iget-object v0, p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 29
    .line 30
    if-eqz v0, :cond_3

    .line 31
    .line 32
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 33
    .line 34
    check-cast v2, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 35
    .line 36
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    instance-of v3, v0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 40
    .line 41
    if-eqz v3, :cond_4

    .line 42
    .line 43
    move-object v3, v0

    .line 44
    check-cast v3, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 45
    .line 46
    iget-object v4, v3, Lcom/facebook/yoga/YogaNodeJNIBase;->W:Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 47
    .line 48
    if-nez v4, :cond_2

    .line 49
    .line 50
    iget-object v4, v2, Lcom/facebook/yoga/YogaNodeJNIBase;->Y:Ljava/util/ArrayList;

    .line 51
    .line 52
    if-nez v4, :cond_1

    .line 53
    .line 54
    new-instance v4, Ljava/util/ArrayList;

    .line 55
    .line 56
    invoke-direct {v4, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 57
    .line 58
    .line 59
    iput-object v4, v2, Lcom/facebook/yoga/YogaNodeJNIBase;->Y:Ljava/util/ArrayList;

    .line 60
    .line 61
    :cond_1
    invoke-interface {v4, p2, v0}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    iput-object v2, v3, Lcom/facebook/yoga/YogaNodeJNIBase;->W:Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 65
    .line 66
    iget-wide v0, v2, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 67
    .line 68
    iget-wide v2, v3, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 69
    .line 70
    invoke-static {v0, v1, v2, v3, p2}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeInsertChildJNI(JJI)V

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_2
    const-string p0, "Child already has a parent, it must be removed first."

    .line 75
    .line 76
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    return-void

    .line 80
    :cond_3
    new-instance p2, Ljava/lang/RuntimeException;

    .line 81
    .line 82
    new-instance v0, Ljava/lang/StringBuilder;

    .line 83
    .line 84
    const-string v1, "Cannot add a child that doesn\'t have a YogaNode to a parent without a measure function! (Trying to add a \'"

    .line 85
    .line 86
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->toString()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    const-string p1, "\' to a \'"

    .line 97
    .line 98
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    const-string p0, "\')"

    .line 109
    .line 110
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    invoke-direct {p2, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    throw p2

    .line 121
    :cond_4
    :goto_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->markUpdated()V

    .line 122
    .line 123
    .line 124
    invoke-direct {p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getTotalNativeNodeContributionToParent()I

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    iget p2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 129
    .line 130
    add-int/2addr p2, p1

    .line 131
    iput p2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 132
    .line 133
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->updateNativeChildrenCountInParent(I)V

    .line 134
    .line 135
    .line 136
    return-void
.end method

.method public bridge synthetic addNativeChildAt(Lcom/facebook/react/uimanager/ReactShadowNode;I)V
    .locals 0

    .line 19
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->addNativeChildAt(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;I)V

    return-void
.end method

.method public final addNativeChildAt(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljava/util/ArrayList;

    .line 6
    .line 7
    const/4 v1, 0x4

    .line 8
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 12
    .line 13
    :cond_0
    invoke-virtual {v0, p2, p1}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    iput-object p0, p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 17
    .line 18
    return-void
.end method

.method public calculateLayout()V
    .locals 1

    const/high16 v0, 0x7fc00000    # Float.NaN

    .line 94
    invoke-virtual {p0, v0, v0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->calculateLayout(FF)V

    return-void
.end method

.method public calculateLayout(FF)V
    .locals 8

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    new-instance v0, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    move v2, v1

    .line 18
    :goto_0
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    if-ge v2, v3, :cond_1

    .line 23
    .line 24
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    check-cast v3, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 32
    .line 33
    iget-object v3, v3, Lcom/facebook/yoga/YogaNodeJNIBase;->Y:Ljava/util/ArrayList;

    .line 34
    .line 35
    if-eqz v3, :cond_0

    .line 36
    .line 37
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    move v5, v1

    .line 42
    :goto_1
    if-ge v5, v4, :cond_0

    .line 43
    .line 44
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v6

    .line 48
    add-int/lit8 v5, v5, 0x1

    .line 49
    .line 50
    check-cast v6, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 51
    .line 52
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    new-array v2, v1, [Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 63
    .line 64
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    move-object v7, v0

    .line 69
    check-cast v7, [Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 70
    .line 71
    array-length v0, v7

    .line 72
    new-array v6, v0, [J

    .line 73
    .line 74
    array-length v0, v7

    .line 75
    :goto_2
    if-ge v1, v0, :cond_2

    .line 76
    .line 77
    aget-object v2, v7, v1

    .line 78
    .line 79
    iget-wide v2, v2, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 80
    .line 81
    aput-wide v2, v6, v1

    .line 82
    .line 83
    add-int/lit8 v1, v1, 0x1

    .line 84
    .line 85
    goto :goto_2

    .line 86
    :cond_2
    iget-wide v2, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 87
    .line 88
    move v4, p1

    .line 89
    move v5, p2

    .line 90
    invoke-static/range {v2 .. v7}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeCalculateLayoutJNI(JFF[J[Lcom/facebook/yoga/YogaNodeJNIBase;)V

    .line 91
    .line 92
    .line 93
    return-void
.end method

.method public calculateLayoutOnChildren()Ljava/lang/Iterable;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Iterable<",
            "Lcom/facebook/react/uimanager/ReactShadowNode<",
            "*>;>;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isVirtualAnchor()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 10
    .line 11
    return-object p0
.end method

.method public dirty()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isVirtual()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 8
    .line 9
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeMarkDirtyJNI(J)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->dirty()V

    .line 28
    .line 29
    .line 30
    :cond_1
    return-void
.end method

.method public dispatchUpdates(FFLcom/facebook/react/uimanager/UIViewOperationQueue;Lcom/facebook/react/uimanager/NativeViewHierarchyOptimizer;)V
    .locals 3

    .line 1
    iget-boolean p4, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, p3}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->onCollectExtraUpdates(Lcom/facebook/react/uimanager/UIViewOperationQueue;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->hasNewLayout()Z

    .line 9
    .line 10
    .line 11
    move-result p3

    .line 12
    if-eqz p3, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutX()F

    .line 15
    .line 16
    .line 17
    move-result p3

    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutY()F

    .line 19
    .line 20
    .line 21
    move-result p4

    .line 22
    add-float/2addr p1, p3

    .line 23
    invoke-static {p1}, Ljava/lang/Math;->round(F)I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    add-float/2addr p2, p4

    .line 28
    invoke-static {p2}, Ljava/lang/Math;->round(F)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutWidth()F

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    add-float/2addr v2, p1

    .line 37
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutHeight()F

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    add-float/2addr v2, p2

    .line 46
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 47
    .line 48
    .line 49
    move-result p2

    .line 50
    invoke-static {p3}, Ljava/lang/Math;->round(F)I

    .line 51
    .line 52
    .line 53
    move-result p3

    .line 54
    invoke-static {p4}, Ljava/lang/Math;->round(F)I

    .line 55
    .line 56
    .line 57
    move-result p4

    .line 58
    sub-int/2addr p1, v0

    .line 59
    sub-int/2addr p2, v1

    .line 60
    iput p3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenX:I

    .line 61
    .line 62
    iput p4, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenY:I

    .line 63
    .line 64
    iput p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenWidth:I

    .line 65
    .line 66
    iput p2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenHeight:I

    .line 67
    .line 68
    :cond_1
    return-void
.end method

.method public dispatchUpdatesWillChangeLayout(FF)Z
    .locals 6

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->hasNewLayout()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    return v1

    .line 9
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutX()F

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutY()F

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    add-float/2addr p1, v0

    .line 18
    invoke-static {p1}, Ljava/lang/Math;->round(F)I

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    add-float/2addr p2, v2

    .line 23
    invoke-static {p2}, Ljava/lang/Math;->round(F)I

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutWidth()F

    .line 28
    .line 29
    .line 30
    move-result v5

    .line 31
    add-float/2addr v5, p1

    .line 32
    invoke-static {v5}, Ljava/lang/Math;->round(F)I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutHeight()F

    .line 37
    .line 38
    .line 39
    move-result v5

    .line 40
    add-float/2addr v5, p2

    .line 41
    invoke-static {v5}, Ljava/lang/Math;->round(F)I

    .line 42
    .line 43
    .line 44
    move-result p2

    .line 45
    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 50
    .line 51
    .line 52
    move-result v2

    .line 53
    sub-int/2addr p1, v3

    .line 54
    sub-int/2addr p2, v4

    .line 55
    iget v3, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenX:I

    .line 56
    .line 57
    if-ne v0, v3, :cond_1

    .line 58
    .line 59
    iget v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenY:I

    .line 60
    .line 61
    if-ne v2, v0, :cond_1

    .line 62
    .line 63
    iget v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenWidth:I

    .line 64
    .line 65
    if-ne p1, v0, :cond_1

    .line 66
    .line 67
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenHeight:I

    .line 68
    .line 69
    if-ne p2, p0, :cond_1

    .line 70
    .line 71
    return v1

    .line 72
    :cond_1
    const/4 p0, 0x1

    .line 73
    return p0
.end method

.method public dispose()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lvc3;->j()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic getChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 0

    .line 26
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    move-result-object p0

    return-object p0
.end method

.method public final getChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 13
    .line 14
    const-string v0, "Index "

    .line 15
    .line 16
    const-string v1, " out of bounds: node has no children"

    .line 17
    .line 18
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-direct {p0, p1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    throw p0
.end method

.method public final getChildCount()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public getFlex()F
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleGetFlexJNI(J)F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public getHeightMeasureSpec()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mHeightMeasureSpec:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public getHierarchyInfo()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getHierarchyInfoWithIndentation(Ljava/lang/StringBuilder;I)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final getLayoutDirection()Lnc3;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvc3;->a()Lnc3;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getLayoutHeight()F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvc3;->b()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public bridge synthetic getLayoutParent()Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 0

    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getLayoutParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    move-result-object p0

    return-object p0
.end method

.method public final getLayoutParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mLayoutParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getNativeParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public final getLayoutWidth()F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvc3;->d()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getLayoutX()F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvc3;->e()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getLayoutY()F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvc3;->f()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getNativeChildCount()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public bridge synthetic getNativeOffsetForChild(Lcom/facebook/react/uimanager/ReactShadowNode;)I
    .locals 0

    .line 58
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getNativeOffsetForChild(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)I

    move-result p0

    return p0
.end method

.method public final getNativeOffsetForChild(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)I
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildCount()I

    .line 4
    .line 5
    .line 6
    move-result v2

    .line 7
    if-ge v0, v2, :cond_1

    .line 8
    .line 9
    invoke-virtual {p0, v0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    if-ne p1, v2, :cond_0

    .line 14
    .line 15
    return v1

    .line 16
    :cond_0
    invoke-direct {v2}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getTotalNativeNodeContributionToParent()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    add-int/2addr v1, v2

    .line 21
    add-int/lit8 v0, v0, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    new-instance v0, Ljava/lang/RuntimeException;

    .line 25
    .line 26
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getReactTag()I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mReactTag:I

    .line 31
    .line 32
    new-instance v1, Ljava/lang/StringBuilder;

    .line 33
    .line 34
    const-string v2, "Child "

    .line 35
    .line 36
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string p1, " was not a child of "

    .line 43
    .line 44
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-direct {v0, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    throw v0
.end method

.method public bridge synthetic getNativeParent()Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getNativeParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getNativeParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
    .locals 0

    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    return-object p0
.end method

.method public final getPadding(I)F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Lvc3;->c(Lpc3;)F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public bridge synthetic getParent()Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
    .locals 0

    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    return-object p0
.end method

.method public final getReactTag()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mReactTag:I

    .line 2
    .line 3
    return p0
.end method

.method public final getRootTag()I
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mRootTag:I

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    const/4 v0, 0x0

    .line 8
    :goto_0
    invoke-static {v0}, Ldv3;->a(Z)V

    .line 9
    .line 10
    .line 11
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mRootTag:I

    .line 12
    .line 13
    return p0
.end method

.method public getScreenHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenHeight:I

    .line 2
    .line 3
    return p0
.end method

.method public getScreenWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenWidth:I

    .line 2
    .line 3
    return p0
.end method

.method public getScreenX()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenX:I

    .line 2
    .line 3
    return p0
.end method

.method public getScreenY()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mScreenY:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStyleHeight()Lcom/facebook/yoga/YogaValue;
    .locals 4

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleGetHeightJNI(J)J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    new-instance p0, Lcom/facebook/yoga/YogaValue;

    .line 12
    .line 13
    long-to-int v2, v0

    .line 14
    invoke-static {v2}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    const/16 v3, 0x20

    .line 19
    .line 20
    shr-long/2addr v0, v3

    .line 21
    long-to-int v0, v0

    .line 22
    sget-object v1, Lzc3;->X:Lgw1;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    packed-switch v0, :pswitch_data_0

    .line 28
    .line 29
    .line 30
    const-string p0, "Unknown enum value: "

    .line 31
    .line 32
    invoke-static {v0, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    const/4 p0, 0x0

    .line 40
    return-object p0

    .line 41
    :pswitch_0
    sget-object v0, Lzc3;->e0:Lzc3;

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :pswitch_1
    sget-object v0, Lzc3;->d0:Lzc3;

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :pswitch_2
    sget-object v0, Lzc3;->c0:Lzc3;

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :pswitch_3
    sget-object v0, Lzc3;->b0:Lzc3;

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :pswitch_4
    sget-object v0, Lzc3;->a0:Lzc3;

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :pswitch_5
    sget-object v0, Lzc3;->Z:Lzc3;

    .line 57
    .line 58
    goto :goto_0

    .line 59
    :pswitch_6
    sget-object v0, Lzc3;->Y:Lzc3;

    .line 60
    .line 61
    :goto_0
    invoke-direct {p0, v2, v0}, Lcom/facebook/yoga/YogaValue;-><init>(FLzc3;)V

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final getStylePadding(I)Lcom/facebook/yoga/YogaValue;
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleGetPaddingJNI(JI)J

    .line 17
    .line 18
    .line 19
    move-result-wide p0

    .line 20
    new-instance v0, Lcom/facebook/yoga/YogaValue;

    .line 21
    .line 22
    long-to-int v1, p0

    .line 23
    invoke-static {v1}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    const/16 v2, 0x20

    .line 28
    .line 29
    shr-long/2addr p0, v2

    .line 30
    long-to-int p0, p0

    .line 31
    sget-object p1, Lzc3;->X:Lgw1;

    .line 32
    .line 33
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    packed-switch p0, :pswitch_data_0

    .line 37
    .line 38
    .line 39
    const-string p1, "Unknown enum value: "

    .line 40
    .line 41
    invoke-static {p0, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    const/4 p0, 0x0

    .line 49
    return-object p0

    .line 50
    :pswitch_0
    sget-object p0, Lzc3;->e0:Lzc3;

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :pswitch_1
    sget-object p0, Lzc3;->d0:Lzc3;

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :pswitch_2
    sget-object p0, Lzc3;->c0:Lzc3;

    .line 57
    .line 58
    goto :goto_0

    .line 59
    :pswitch_3
    sget-object p0, Lzc3;->b0:Lzc3;

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :pswitch_4
    sget-object p0, Lzc3;->a0:Lzc3;

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :pswitch_5
    sget-object p0, Lzc3;->Z:Lzc3;

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :pswitch_6
    sget-object p0, Lzc3;->Y:Lzc3;

    .line 69
    .line 70
    :goto_0
    invoke-direct {v0, v1, p0}, Lcom/facebook/yoga/YogaValue;-><init>(FLzc3;)V

    .line 71
    .line 72
    .line 73
    return-object v0

    .line 74
    nop

    .line 75
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final getStyleWidth()Lcom/facebook/yoga/YogaValue;
    .locals 4

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleGetWidthJNI(J)J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    new-instance p0, Lcom/facebook/yoga/YogaValue;

    .line 12
    .line 13
    long-to-int v2, v0

    .line 14
    invoke-static {v2}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    const/16 v3, 0x20

    .line 19
    .line 20
    shr-long/2addr v0, v3

    .line 21
    long-to-int v0, v0

    .line 22
    sget-object v1, Lzc3;->X:Lgw1;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    packed-switch v0, :pswitch_data_0

    .line 28
    .line 29
    .line 30
    const-string p0, "Unknown enum value: "

    .line 31
    .line 32
    invoke-static {v0, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    const/4 p0, 0x0

    .line 40
    return-object p0

    .line 41
    :pswitch_0
    sget-object v0, Lzc3;->e0:Lzc3;

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :pswitch_1
    sget-object v0, Lzc3;->d0:Lzc3;

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :pswitch_2
    sget-object v0, Lzc3;->c0:Lzc3;

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :pswitch_3
    sget-object v0, Lzc3;->b0:Lzc3;

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :pswitch_4
    sget-object v0, Lzc3;->a0:Lzc3;

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :pswitch_5
    sget-object v0, Lzc3;->Z:Lzc3;

    .line 57
    .line 58
    goto :goto_0

    .line 59
    :pswitch_6
    sget-object v0, Lzc3;->Y:Lzc3;

    .line 60
    .line 61
    :goto_0
    invoke-direct {p0, v2, v0}, Lcom/facebook/yoga/YogaValue;-><init>(FLzc3;)V

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final getThemedContext()Lcom/facebook/react/uimanager/ThemedReactContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mThemedContext:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 2
    .line 3
    invoke-static {p0}, Ldv3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public final getTotalNativeChildren()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 2
    .line 3
    return p0
.end method

.method public final getViewClass()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mViewClassName:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {p0}, Ldv3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public getWidthMeasureSpec()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mWidthMeasureSpec:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final hasNewLayout()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lvc3;->g()Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public final hasUnseenUpdates()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 2
    .line 3
    return p0
.end method

.method public final hasUpdates()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->hasNewLayout()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isDirty()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-nez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x1

    .line 20
    return p0
.end method

.method public hoistNativeChildren()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public bridge synthetic indexOf(Lcom/facebook/react/uimanager/ReactShadowNode;)I
    .locals 0

    .line 12
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->indexOf(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)I

    move-result p0

    return p0
.end method

.method public final indexOf(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    const/4 p0, -0x1

    .line 6
    return p0

    .line 7
    :cond_0
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public bridge synthetic indexOfNativeChild(Lcom/facebook/react/uimanager/ReactShadowNode;)I
    .locals 0

    .line 13
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->indexOfNativeChild(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)I

    move-result p0

    return p0
.end method

.method public final indexOfNativeChild(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-static {v0}, Ldv3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public bridge synthetic isDescendantOf(Lcom/facebook/react/uimanager/ReactShadowNode;)Z
    .locals 0

    .line 18
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isDescendantOf(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)Z

    move-result p0

    return p0
.end method

.method public isDescendantOf(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    if-eqz p0, :cond_1

    .line 6
    .line 7
    if-ne p0, p1, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    goto :goto_0

    .line 16
    :cond_1
    const/4 p0, 0x0

    .line 17
    return p0
.end method

.method public final isDirty()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 6
    .line 7
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 8
    .line 9
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeIsDirtyJNI(J)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method public final isLayoutOnly()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mIsLayoutOnly:Z

    .line 2
    .line 3
    return p0
.end method

.method public isMeasureDefined()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 p0, 0x0

    .line 7
    return p0
.end method

.method public isVirtual()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public isVirtualAnchor()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public isYogaLeafNode()Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isMeasureDefined()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final markLayoutSeen()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lvc3;->h()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final markUpdateSeen()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->hasNewLayout()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->markLayoutSeen()V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public markUpdated()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNodeUpdated:Z

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->markUpdated()V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method public onAfterUpdateTransaction()V
    .locals 0

    .line 1
    return-void
.end method

.method public onBeforeLayout(Lcom/facebook/react/uimanager/NativeViewHierarchyOptimizer;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onCollectExtraUpdates(Lcom/facebook/react/uimanager/UIViewOperationQueue;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final removeAllNativeChildren()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    add-int/lit8 v0, v0, -0x1

    .line 10
    .line 11
    :goto_0
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 12
    .line 13
    if-ltz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    iput-object v2, v1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 23
    .line 24
    add-int/lit8 v0, v0, -0x1

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 28
    .line 29
    .line 30
    :cond_1
    return-void
.end method

.method public removeAndDisposeAllChildren()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildCount()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    add-int/lit8 v0, v0, -0x1

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    :goto_0
    if-ltz v0, :cond_2

    .line 16
    .line 17
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 18
    .line 19
    if-eqz v2, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isYogaLeafNode()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-nez v2, :cond_1

    .line 26
    .line 27
    iget-object v2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 28
    .line 29
    invoke-virtual {v2, v0}, Lvc3;->i(I)Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 30
    .line 31
    .line 32
    :cond_1
    invoke-virtual {p0, v0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    const/4 v3, 0x0

    .line 37
    iput-object v3, v2, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 38
    .line 39
    invoke-direct {v2}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getTotalNativeNodeContributionToParent()I

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    add-int/2addr v1, v3

    .line 44
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->dispose()V

    .line 45
    .line 46
    .line 47
    add-int/lit8 v0, v0, -0x1

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_2
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 51
    .line 52
    invoke-static {v0}, Ldv3;->c(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/util/ArrayList;->clear()V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->markUpdated()V

    .line 59
    .line 60
    .line 61
    iget v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 62
    .line 63
    sub-int/2addr v0, v1

    .line 64
    iput v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 65
    .line 66
    neg-int v0, v1

    .line 67
    invoke-direct {p0, v0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->updateNativeChildrenCountInParent(I)V

    .line 68
    .line 69
    .line 70
    return-void
.end method

.method public bridge synthetic removeChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 0

    .line 60
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->removeChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    move-result-object p0

    return-object p0
.end method

.method public removeChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    iput-object v1, v0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 13
    .line 14
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->isYogaLeafNode()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-nez v1, :cond_0

    .line 23
    .line 24
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 25
    .line 26
    invoke-virtual {v1, p1}, Lvc3;->i(I)Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 27
    .line 28
    .line 29
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->markUpdated()V

    .line 30
    .line 31
    .line 32
    invoke-direct {v0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getTotalNativeNodeContributionToParent()I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    iget v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 37
    .line 38
    sub-int/2addr v1, p1

    .line 39
    iput v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mTotalNativeChildren:I

    .line 40
    .line 41
    neg-int p1, p1

    .line 42
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->updateNativeChildrenCountInParent(I)V

    .line 43
    .line 44
    .line 45
    return-object v0

    .line 46
    :cond_1
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 47
    .line 48
    const-string v0, "Index "

    .line 49
    .line 50
    const-string v1, " out of bounds: node has no children"

    .line 51
    .line 52
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-direct {p0, p1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    throw p0
.end method

.method public bridge synthetic removeNativeChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 0

    .line 18
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->removeNativeChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    move-result-object p0

    return-object p0
.end method

.method public final removeNativeChildAt(I)Lcom/facebook/react/uimanager/ReactShadowNodeImpl;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-static {v0}, Ldv3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeChildren:Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    iput-object p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 16
    .line 17
    return-object p0
.end method

.method public setAlignContent(Ljc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Ljc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetAlignContentJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setAlignItems(Ljc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Ljc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetAlignItemsJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setAlignSelf(Ljc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Ljc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetAlignSelfJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setBaselineFunction(Lkc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    :goto_0
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeSetHasBaselineFuncJNI(JZ)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public setBorder(IF)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0, p2}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetBorderJNI(JIF)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setColumnGap(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetGapJNI(JIF)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setColumnGapPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetGapPercentJNI(JIF)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setDefaultPadding(IF)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mDefaultPadding:Lcom/facebook/react/uimanager/Spacing;

    .line 2
    .line 3
    invoke-virtual {v0, p1, p2}, Lcom/facebook/react/uimanager/Spacing;->set(IF)Z

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->updatePadding()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public setDisplay(Loc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    iget-byte p0, p1, Loc3;->W:B

    .line 10
    .line 11
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetDisplayJNI(JI)V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-string p0, "display must not be null"

    .line 16
    .line 17
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public setFlex(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setFlexBasis(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexBasisJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setFlexBasisAuto()V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexBasisAutoJNI(J)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setFlexBasisPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexBasisPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setFlexDirection(Lqc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Lqc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexDirectionJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setFlexGrow(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexGrowJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setFlexShrink(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexShrinkJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setFlexWrap(Lad3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Lad3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetFlexWrapJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setGap(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    const/4 p0, 0x2

    .line 8
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetGapJNI(JIF)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setGapPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    const/4 p0, 0x2

    .line 8
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetGapJNI(JIF)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setIsLayoutOnly(Z)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getParent()Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    move v0, v2

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move v0, v1

    .line 12
    :goto_0
    const-string v3, "Must remove from no opt parent first"

    .line 13
    .line 14
    invoke-static {v0, v3}, Ldv3;->b(ZLjava/lang/String;)V

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mNativeParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 18
    .line 19
    if-nez v0, :cond_1

    .line 20
    .line 21
    move v0, v2

    .line 22
    goto :goto_1

    .line 23
    :cond_1
    move v0, v1

    .line 24
    :goto_1
    const-string v3, "Must remove from native parent first"

    .line 25
    .line 26
    invoke-static {v0, v3}, Ldv3;->b(ZLjava/lang/String;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getNativeChildCount()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-nez v0, :cond_2

    .line 34
    .line 35
    move v1, v2

    .line 36
    :cond_2
    const-string v0, "Must remove all native children first"

    .line 37
    .line 38
    invoke-static {v1, v0}, Ldv3;->b(ZLjava/lang/String;)V

    .line 39
    .line 40
    .line 41
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mIsLayoutOnly:Z

    .line 42
    .line 43
    return-void
.end method

.method public setJustifyContent(Lrc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Lrc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetJustifyContentJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setLayoutDirection(Lnc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Lnc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetDirectionJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public bridge synthetic setLayoutParent(Lcom/facebook/react/uimanager/ReactShadowNode;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->setLayoutParent(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setLayoutParent(Lcom/facebook/react/uimanager/ReactShadowNodeImpl;)V
    .locals 0

    .line 7
    iput-object p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mLayoutParent:Lcom/facebook/react/uimanager/ReactShadowNodeImpl;

    return-void
.end method

.method public setLocalData(Ljava/lang/Object;)V
    .locals 0

    .line 1
    return-void
.end method

.method public setMargin(IF)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0, p2}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMarginJNI(JIF)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setMarginAuto(I)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMarginAutoJNI(JI)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setMarginPercent(IF)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0, p2}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMarginPercentJNI(JIF)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setMeasureFunction(Ltc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    :goto_0
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeSetHasMeasureFuncJNI(JZ)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public setMeasureSpecs(II)V
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iput-object p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mWidthMeasureSpec:Ljava/lang/Integer;

    .line 6
    .line 7
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iput-object p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mHeightMeasureSpec:Ljava/lang/Integer;

    .line 12
    .line 13
    return-void
.end method

.method public setOverflow(Lxc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    iget-byte p0, p1, Lxc3;->W:B

    .line 10
    .line 11
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetOverflowJNI(JI)V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-string p0, "overflow must not be null"

    .line 16
    .line 17
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public setPadding(IF)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 2
    .line 3
    aput p2, v0, p1

    .line 4
    .line 5
    iget-object p2, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPaddingIsPercent:[Z

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    aput-boolean v0, p2, p1

    .line 9
    .line 10
    invoke-direct {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->updatePadding()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public setPaddingPercent(IF)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPadding:[F

    .line 2
    .line 3
    aput p2, v0, p1

    .line 4
    .line 5
    iget-object v0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mPaddingIsPercent:[Z

    .line 6
    .line 7
    invoke-static {p2}, La04;->a(F)Z

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    xor-int/lit8 p2, p2, 0x1

    .line 12
    .line 13
    aput-boolean p2, v0, p1

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->updatePadding()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setPosition(IF)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0, p2}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPositionJNI(JIF)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setPositionPercent(IF)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    invoke-static {p1}, Lpc3;->a(I)Lpc3;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 13
    .line 14
    iget-byte p0, p1, Lpc3;->W:B

    .line 15
    .line 16
    invoke-static {v0, v1, p0, p2}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPositionPercentJNI(JIF)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setPositionType(Lyc3;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 12
    .line 13
    iget-byte p0, p1, Lyc3;->W:B

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetPositionTypeJNI(JI)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setReactTag(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mReactTag:I

    .line 2
    .line 3
    return-void
.end method

.method public final setRootTag(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mRootTag:I

    .line 2
    .line 3
    return-void
.end method

.method public setRowGap(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetGapJNI(JIF)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setRowGapPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    invoke-static {v0, v1, p0, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetGapPercentJNI(JIF)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public setShouldNotifyOnLayout(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mShouldNotifyOnLayout:Z

    .line 2
    .line 3
    return-void
.end method

.method public setStyleAspectRatio(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetAspectRatioJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleHeight(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetHeightJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleHeightAuto()V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetHeightAutoJNI(J)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleHeightPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetHeightPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMaxHeight(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMaxHeightJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMaxHeightPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMaxHeightPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMaxWidth(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMaxWidthJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMaxWidthPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMaxWidthPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMinHeight(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMinHeightJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMinHeightPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMinHeightPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMinWidth(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMinWidthJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleMinWidthPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetMinWidthPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleWidth(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetWidthJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleWidthAuto()V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetWidthAutoJNI(J)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setStyleWidthPercent(F)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mYogaNode:Lvc3;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 6
    .line 7
    invoke-static {v0, v1, p1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeStyleSetWidthPercentJNI(JF)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setThemedContext(Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mThemedContext:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 2
    .line 3
    return-void
.end method

.method public final setViewClassName(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mViewClassName:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final shouldNotifyOnLayout()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mShouldNotifyOnLayout:Z

    .line 2
    .line 3
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "["

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->mViewClassName:Ljava/lang/String;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, " "

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->getReactTag()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string p0, "]"

    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method public final updateProperties(Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/ViewManagerPropertyUpdater;->updateProps(Lcom/facebook/react/uimanager/ReactShadowNode;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/ReactShadowNodeImpl;->onAfterUpdateTransaction()V

    .line 5
    .line 6
    .line 7
    return-void
.end method
