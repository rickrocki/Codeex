.class public interface abstract Lcom/facebook/react/uimanager/ReactRoot;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/ReactRoot$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/ReactRoot$Companion;

.field public static final STATE_STARTED:I = 0x1

.field public static final STATE_STOPPED:I


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/ReactRoot$Companion;->$$INSTANCE:Lcom/facebook/react/uimanager/ReactRoot$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/facebook/react/uimanager/ReactRoot;->Companion:Lcom/facebook/react/uimanager/ReactRoot$Companion;

    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public abstract getAppProperties()Landroid/os/Bundle;
.end method

.method public abstract getHeightMeasureSpec()I
.end method

.method public abstract getJSModuleName()Ljava/lang/String;
.end method

.method public abstract getRootViewGroup()Landroid/view/ViewGroup;
.end method

.method public abstract getRootViewTag()I
.end method

.method public abstract getState()Ljava/util/concurrent/atomic/AtomicInteger;
.end method

.method public abstract getSurfaceID()Ljava/lang/String;
.end method

.method public abstract getUIManagerType()I
.end method

.method public abstract getWidthMeasureSpec()I
.end method

.method public abstract onStage(I)V
.end method

.method public abstract runApplication()V
.end method

.method public abstract setRootViewTag(I)V
.end method

.method public abstract setShouldLogContentAppeared(Z)V
.end method
