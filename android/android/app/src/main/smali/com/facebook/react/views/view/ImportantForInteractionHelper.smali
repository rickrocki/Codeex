.class public final Lcom/facebook/react/views/view/ImportantForInteractionHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/view/ImportantForInteractionHelper$WhenMappings;
    }
.end annotation


# static fields
.field public static final IMPORTANT_FOR_INTERACTION_AUTO_CSSPOINTEREVENTSAUTO:I = 0x8

.field public static final IMPORTANT_FOR_INTERACTION_DONT_CLIP_DESCENDANTS:I = 0x10

.field public static final IMPORTANT_FOR_INTERACTION_EXCLUDE_DESCENDANTS:I = 0x4

.field public static final IMPORTANT_FOR_INTERACTION_NO:I = 0x2

.field public static final IMPORTANT_FOR_INTERACTION_YES:I = 0x1

.field public static final INSTANCE:Lcom/facebook/react/views/view/ImportantForInteractionHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/view/ImportantForInteractionHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/view/ImportantForInteractionHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/view/ImportantForInteractionHelper;->INSTANCE:Lcom/facebook/react/views/view/ImportantForInteractionHelper;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final setImportantForInteraction(Landroid/view/View;Lcom/facebook/react/uimanager/PointerEvents;Lcom/facebook/react/uimanager/style/Overflow;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->syncAndroidClipBoundsWithOverflow()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    sget-object v0, Lcom/facebook/react/views/view/ImportantForInteractionHelper$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    aget p1, v0, p1

    .line 24
    .line 25
    const/4 v0, 0x1

    .line 26
    if-eq p1, v0, :cond_3

    .line 27
    .line 28
    const/4 v0, 0x2

    .line 29
    if-eq p1, v0, :cond_2

    .line 30
    .line 31
    const/4 v1, 0x3

    .line 32
    if-eq p1, v1, :cond_1

    .line 33
    .line 34
    const/4 v1, 0x4

    .line 35
    if-eq p1, v1, :cond_4

    .line 36
    .line 37
    invoke-static {}, Lw41;->a()V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :cond_1
    const/16 v0, 0xc

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_2
    const/4 v0, 0x6

    .line 45
    goto :goto_0

    .line 46
    :cond_3
    const/16 v0, 0x8

    .line 47
    .line 48
    :cond_4
    :goto_0
    sget-object p1, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 49
    .line 50
    if-ne p2, p1, :cond_5

    .line 51
    .line 52
    const/16 p1, 0x10

    .line 53
    .line 54
    goto :goto_1

    .line 55
    :cond_5
    const/4 p1, 0x0

    .line 56
    :goto_1
    or-int/2addr v0, p1

    .line 57
    sget p1, Lcom/facebook/react/R$id;->important_for_interaction:I

    .line 58
    .line 59
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    return-void
.end method
