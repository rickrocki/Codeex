.class public interface abstract annotation Lcom/facebook/react/uimanager/events/EventCategoryDef;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/annotation/Annotation;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/events/EventCategoryDef$Companion;
    }
.end annotation

.annotation runtime Ljava/lang/annotation/Retention;
    value = .enum Ljava/lang/annotation/RetentionPolicy;->SOURCE:Ljava/lang/annotation/RetentionPolicy;
.end annotation


# static fields
.field public static final CONTINUOUS:I = 0x4

.field public static final CONTINUOUS_END:I = 0x1

.field public static final CONTINUOUS_START:I = 0x0

.field public static final Companion:Lcom/facebook/react/uimanager/events/EventCategoryDef$Companion;

.field public static final DISCRETE:I = 0x3

.field public static final UNSPECIFIED:I = 0x2


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/events/EventCategoryDef$Companion;->$$INSTANCE:Lcom/facebook/react/uimanager/events/EventCategoryDef$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/facebook/react/uimanager/events/EventCategoryDef;->Companion:Lcom/facebook/react/uimanager/events/EventCategoryDef$Companion;

    .line 4
    .line 5
    return-void
.end method
