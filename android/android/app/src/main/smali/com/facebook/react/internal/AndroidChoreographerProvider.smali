.class public final Lcom/facebook/react/internal/AndroidChoreographerProvider;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/internal/ChoreographerProvider;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/internal/AndroidChoreographerProvider$AndroidChoreographer;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/internal/AndroidChoreographerProvider;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/internal/AndroidChoreographerProvider;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/internal/AndroidChoreographerProvider;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/internal/AndroidChoreographerProvider;->INSTANCE:Lcom/facebook/react/internal/AndroidChoreographerProvider;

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

.method public static final getInstance()Lcom/facebook/react/internal/AndroidChoreographerProvider;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/internal/AndroidChoreographerProvider;->INSTANCE:Lcom/facebook/react/internal/AndroidChoreographerProvider;

    .line 2
    .line 3
    return-object v0
.end method


# virtual methods
.method public getChoreographer()Lcom/facebook/react/internal/ChoreographerProvider$Choreographer;
    .locals 0

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/facebook/react/internal/AndroidChoreographerProvider$AndroidChoreographer;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/facebook/react/internal/AndroidChoreographerProvider$AndroidChoreographer;-><init>()V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method
